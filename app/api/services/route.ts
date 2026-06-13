import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const ADMIN_EMAIL = "rizelwinhaner@gmail.com";

// Map status DB ke status frontend
const STATUS_MAP_FROM_DB: Record<string, string> = {
    pending: "received",
    confirmed: "checking",
    in_progress: "repair",
    completed: "done",
    cancelled: "cancelled",
    no_show: "no_show"
};

export async function GET(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { searchParams } = new URL(request.url);
        const id = searchParams.get("id");

        if (id) {
            const { data: booking, error } = await supabase
                .from("service_bookings")
                .select("*")
                .or(`id.eq.${id},tracking_number.eq.${id}`)
                .single();

            if (error || !booking) {
                return NextResponse.json({ error: "Service record not found" }, { status: 404 });
            }

            const { data: logs } = await supabase
                .from("service_tracking_logs")
                .select("*")
                .eq("booking_id", booking.id)
                .order("created_at", { ascending: false });

            return NextResponse.json({ 
                service: { ...booking, status: STATUS_MAP_FROM_DB[booking.status] || booking.status }, 
                logs: logs || [] 
            });
        }

        const { data: { user } } = await supabase.auth.getUser();
        if (!user || user.email !== ADMIN_EMAIL) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { data: services, error: servicesError } = await supabase
            .from("service_bookings")
            .select("*")
            .order("created_at", { ascending: false });

        if (servicesError) throw servicesError;

        const mappedServices = services.map(s => ({
            ...s,
            status: STATUS_MAP_FROM_DB[s.status] || s.status
        }));

        return NextResponse.json({ services: mappedServices });
    } catch (err) {
        console.error("GET /api/services error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();
        const body = await request.json();
        const { name, contact, device, issue } = body;

        if (!name || !contact || !device || !issue) {
            return NextResponse.json({ error: "Missing fields" }, { status: 400 });
        }

        const trackingNumber = `RIZ${new Date().getTime().toString().slice(-9)}`;

        const { data: service, error } = await supabase
            .from("service_bookings")
            .insert({
                customer_name: name,
                customer_phone: contact,
                device_type: device.toLowerCase().includes("hp") || device.toLowerCase().includes("phone") ? "smartphone" : "laptop",
                device_brand: device,
                issue_description: issue,
                status: "pending",
                tracking_number: trackingNumber,
                preferred_date: new Date(),
                service_type: "workshop"
            })
            .select()
            .single();

        if (error) throw error;

        await supabase.from("service_tracking_logs").insert({
            booking_id: service.id,
            status: "received",
            title: "Perangkat Diterima",
            description: "Pesanan servis baru telah diterima oleh sistem.",
            created_by: user?.id || null
        });

        return NextResponse.json({ service: { ...service, status: "received" } }, { status: 201 });
    } catch (err) {
        console.error("POST /api/services error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}