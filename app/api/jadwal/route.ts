import { NextResponse } from "next/server";
import pool from "@/lib/db";

// READ: Menampilkan semua jadwal
export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM jadwal ORDER BY id DESC");
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal mengambil data jadwal" },
      { status: 500 }
    );
  }
}

// CREATE: Menambahkan jadwal
export async function POST(request: Request) {
  try {
    const { matakuliah, dosen, hari, jam, ruangan } = await request.json();

    if (!matakuliah || !dosen || !hari || !jam || !ruangan) {
      return NextResponse.json(
        { message: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    const [result] = await pool.execute(
      `INSERT INTO jadwal (matakuliah, dosen, hari, jam, ruangan) VALUES (?, ?, ?, ?, ?)`,
      [matakuliah, dosen, hari, jam, ruangan]
    );

    return NextResponse.json(
      { message: "Jadwal berhasil ditambahkan", result },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal menambahkan jadwal" },
      { status: 500 }
    );
  }
}