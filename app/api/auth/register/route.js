import { NextResponse } from "next/server";
import { getDb, createPatient } from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    const db = await getDb();

    const { name, email, password, phone } = await req.json();

    if (!name || !email || !password || !phone) {
      return NextResponse.json(
        { message: "Name, email, password, and phone are required" },
        { status: 400 }
      );
    }

    const userExists = await db.get(
      "SELECT * FROM users WHERE email = ?",
      email
    );

    if (userExists) {
      return NextResponse.json(
        { message: "User already exists" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.run("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [
      name,
      email,
      hashedPassword,
    ]);

    // Add the registered user to the patients table
    await createPatient(name, email, phone);

    return NextResponse.json(
      { message: "User registered successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
