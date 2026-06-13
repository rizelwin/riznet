import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const ADMIN_EMAIL = "rizelwinhaner@gmail.com";
const VALID_STATUSES = ["received", "checking", "repair", "done"] as const;
type ServiceStatus = (typeof VALID_STATUSES)[number];

const STATUS_MAP_TO_DB: Record<ServiceStatus, string> = {
    received: "pending",
    checking: "confirmed",
    repair: "in_progress",
    done: "completed",
};

const STATUS_TITLES: Record<ServiceStatus, string> = {
    received: "Perangkat Diterima",
    checking: "Sedang Diagnosa",
    repair: "Dalam Perbaikan",
    done: "Selesai Diperbaiki",
};

export async function PATCH(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user || user.email !== ADMIN_EMAIL) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
        }

        const { id } = await params;
        const body = await request.json();
        const { status, note } = body as { status?: string; note?: string };

        if (!status || !VALID_STATUSES.includes(status as ServiceStatus)) {
            return NextResponse.json({ error: "Invalid status" }, { status: 400 });
        }

        if (!note || note.trim().length < 3) {
            return NextResponse.json({ error: "Tracking note is required (min 3 chars)" }, { status: 400 });
        }

        const dbStatus = STATUS_MAP_TO_DB[status as ServiceStatus];
        const { error: updateError } = await supabase
            .from("service_bookings")
            .update({ status: dbStatus as any, updated_at: new Date().toISOString() })
            .eq("id", id);

        if (updateError) throw updateError;

        const { error: logError } = await supabase
            .from("service_tracking_logs")
            .insert({
                booking_id: id,
                status: status,
                title: STATUS_TITLES[status as ServiceStatus],
                description: note.trim(),
                created_by: user.id,
            });

        if (logError) throw logError;

        return NextResponse.json({ success: true, message: "Status & tracking updated" });
    } catch (err) {
        console.error("PATCH /api/services/[id] error:", err);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}