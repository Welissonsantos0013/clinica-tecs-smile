import { NextResponse } from "next/server";
import { createPatient, getAllPatients } from "@/lib/db";

export async function GET() {
  try {
    const patients = await getAllPatients();
    return NextResponse.json(patients, { status: 200 });
  } catch (error) {
    console.error("Error fetching patients:", error);
    return NextResponse.json(
      { message: "Error fetching patients", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const { name, email, phone } = await request.json();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { message: "Missing required fields: name, email, phone" },
        { status: 400 }
      );
    }

    const newPatient = await createPatient(name, email, phone);
    return NextResponse.json(newPatient, { status: 201 });
  } catch (error) {
    console.error("Error creating patient:", error);
    return NextResponse.json(
      { message: "Error creating patient", error: error.message },
      { status: 500 }
    );
  }
}
