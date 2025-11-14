import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import bcrypt from 'bcryptjs';

let db = null;

export async function getDb() {
  if (!db) {
    db = await open({
      filename: './tecs-smile.db',
      driver: sqlite3.Database,
    });
  }
  return db;
}

export async function initDb() {
  const db = await getDb();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user'
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      service TEXT NOT NULL,
      FOREIGN KEY (userId) REFERENCES users (id)
    );

    CREATE TABLE IF NOT EXISTS patients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL
    );
  `);

  // Check if an admin user already exists
  const adminExists = await db.get("SELECT * FROM users WHERE email = ?", "adm");

  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("adm", 10);
    await db.run(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
      ["Admin User", "adm", hashedPassword, "admin"]
    );
    console.log("Default admin user created: adm / adm");
  }
}

export async function getAllAppointments() {
  const db = await getDb();
  const appointments = await db.all(`
    SELECT
      appointments.id,
      appointments.userId,
      appointments.date,
      appointments.time,
      appointments.service,
      users.name as userName,
      users.email as userEmail
    FROM
      appointments
    JOIN
      users ON appointments.userId = users.id
    ORDER BY
      appointments.date DESC, appointments.time DESC
  `);
  return appointments;
}

export async function createPatient(name, email, phone) {
  const db = await getDb();
  const result = await db.run(
    "INSERT INTO patients (name, email, phone) VALUES (?, ?, ?)",
    [name, email, phone]
  );
  return { id: result.lastID, name, email, phone };
}

export async function getAllPatients() {
  const db = await getDb();
  const patients = await db.all("SELECT * FROM patients");
  return patients;
}

export async function getAppointmentsByUserId(userId) {
  const db = await getDb();
  const appointments = await db.all(`
    SELECT
      appointments.id,
      appointments.userId,
      appointments.date,
      appointments.time,
      appointments.service,
      users.name as userName,
      users.email as userEmail
    FROM
      appointments
    JOIN
      users ON appointments.userId = users.id
    WHERE
      appointments.userId = ?
    ORDER BY
      appointments.date DESC, appointments.time DESC
  `, userId);
  return appointments;
}

