import { NextResponse } from "next/server";
import type { RowDataPacket } from "mysql2/promise";
import pool from "@/lib/db";

interface UserListRow extends RowDataPacket {
  id: number;
  email: string;
  nama: string;
  role: "admin" | "user";
}

export async function GET() {
  try {
    const [rows] = await pool.execute<UserListRow[]>(
      "SELECT id, email, nama, role FROM users ORDER BY id DESC"
    );
    return NextResponse.json(rows);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal mengambil data user";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { email, password, nama, role } = await request.json();

    if (!email || !password || !nama) {
      return NextResponse.json(
        { error: "Email, password, dan nama wajib diisi" },
        { status: 400 }
      );
    }

    await pool.execute(
      "INSERT INTO users (email, password, nama, role) VALUES (?, ?, ?, ?)",
      [email, password, nama, role || "user"]
    );

    return NextResponse.json(
      { message: "User berhasil ditambahkan" },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal menambah user";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}