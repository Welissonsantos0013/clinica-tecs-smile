import { NextResponse } from "next/server";
import { getAppointmentsByUserId } from "@/lib/db";

export async function GET(request, { params }) {
  try {
    const { userId } = params;

    if (!userId) {
      return NextResponse.json(
        { message: "User ID is required" },
        { status: 400 }
      );
    }

    const appointments = await getAppointmentsByUserId(parseInt(userId));
    return NextResponse.json(appointments, { status: 200 });
  } catch (error) {
    console.error("Error fetching user appointments:", error);
    return NextResponse.json(
      { message: "Error fetching user appointments", error: error.message },
      { status: 500 }
    );
  }
}
