import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  try {
    const { phone, email, fullName } = await request.json();

    if (!phone && !email) {
      return NextResponse.json(
        { error: "Phone or email is required" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    let error;
    if (phone) {
      const result = await supabase.auth.signInWithOtp({
        phone,
        options: {
          shouldCreateUser: true,
          data: { full_name: fullName },
        },
      });
      error = result.error;
    } else if (email) {
      const result = await supabase.auth.signInWithOtp({
        email,
        options: {
          shouldCreateUser: true,
          data: { full_name: fullName },
        },
      });
      error = result.error;
    }

    if (error) {
      console.error("Signup Send OTP Error:", error.message);
      return NextResponse.json(
        { error: "Failed to send verification code" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Verification code sent" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Signup Send OTP API Error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}