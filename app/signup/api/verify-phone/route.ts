import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    const { phone, email, token, fullName, password } = await request.json();

    if ((!phone && !email) || !token) {
      return NextResponse.json(
        { error: "Phone/email and token are required" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    const { data, error } = await supabase.auth.verifyOtp({
      ...(phone
        ? { phone, type: "sms" as const }
        : { email, type: "email" as const }),
      token,
    });

    if (error) {
      console.error("Signup Verify OTP Error:", error.message);
      return NextResponse.json(
        { error: "Invalid or expired verification code" },
        { status: 400 }
      );
    }

    if (!data.session || !data.user) {
      return NextResponse.json(
        { error: "Failed to create session" },
        { status: 500 }
      );
    }

    const updateData: any = {
      data: { full_name: fullName },
    };

    if (password) {
      updateData.password = password;
    }

    await supabase.auth.updateUser(updateData);

    const cookieStore = await cookies();
    cookieStore.set("sb-access-token", data.session.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    cookieStore.set("sb-refresh-token", data.session.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30,
      path: "/",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully",
        user: data.user,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Signup Verify API Error:", error);
    return NextResponse.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}