
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

// export const dynamic = "force-dynamic";

export async function GET() {
  // Temporary endpoint for local development only.
  if (process.env.NODE_ENV !== "development") {
    return new NextResponse(null, { status: 404 });
  }

  try {
    const supabase = createAdminClient();

    const { data, error } = await supabase
      .from("connection_test")
      .select("message")
      .eq("id", 1)
      .single();

    if (error) {
      console.error("Database connection error:", error);

      return NextResponse.json(
        {
          success: false,
          message: "Database connection failed",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      application: "Nosowild Platform",
      database: "Connected",
      message: data.message,
    });

  } catch (error) {
    console.error("Health check failed:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Server configuration error",
      },
      { status: 500 }
    );
  }
}
