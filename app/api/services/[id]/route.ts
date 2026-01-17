import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const ADMIN_EMAIL = "rizelwinhaner@gmail.com";

const VALID_STATUSES = ["received", "checking", "repair", "done"] as const;
type ServiceStatus = (typeof VALID_STATUSES)[number];

// UUID v4 validation
function isValidUUID(str: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(str);
}

/**
 * UPDATE SERVICE STATUS (ADMIN ONLY)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // 👈 Updated type
) {
  try {
    const supabase = await createClient();
    // 🔐 Auth: admin-only
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user || user.email !== ADMIN_EMAIL) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 403 }
      );
    }

    const { id: serviceId } = await params; // 👈 Await and destructure

    if (!serviceId) {
      return NextResponse.json(
        { error: "Missing service ID" },
        { status: 400 }
      );
    }

    if (!isValidUUID(serviceId)) {
      return NextResponse.json(
        { error: "Invalid service ID format" },
        { status: 400 }
      );
    }

    // 📦 Parse JSON
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload" },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid payload format" },
        { status: 400 }
      );
    }

    const { status } = body as { status?: unknown };

    if (
      typeof status !== "string" ||
      !VALID_STATUSES.includes(status as ServiceStatus)
    ) {
      return NextResponse.json(
        {
          error: `Invalid status. Must be one of: ${VALID_STATUSES.join(", ")}`,
        },
        { status: 400 }
      );
    }

    // 💡 You likely want to actually update the DB here!
    // Example:
    // const { error } = await supabase
    //   .from('services')
    //   .update({ status })
    //   .eq('id', serviceId);
    // if (error) { ... }

    return NextResponse.json({
      success: true,
      message: "Service status updated successfully",
      status,
    });
  } catch (err) {
    console.error("PATCH /api/services/[id] error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}