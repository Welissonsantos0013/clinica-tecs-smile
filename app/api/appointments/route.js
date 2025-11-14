import { NextResponse } from "next/server";
import { getAllAppointments } from "@/lib/db";

export async function GET() {
  try {
    const appointments = await getAllAppointments();
    return NextResponse.json(appointments, { status: 200 });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
