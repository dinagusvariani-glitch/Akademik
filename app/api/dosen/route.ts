import { NextResponse } from "next/server";
import pool from "@/lib/db";

// READ: Menampilkan semua dosen
export async function GET() {
  try {
    const [rows] = await pool.query("SELECT * FROM dosen ORDER BY id DESC");
    return NextResponse.json(rows);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal mengambil data dosen" },
      { status: 500 }
    );
  }
}

// CREATE: Menambahkan dosen
export async function POST(request: Request) {
  try {
    const { nidn, nama, prodi, email } = await request.json();

    if (!nidn || !nama || !prodi) {
      return NextResponse.json(
        { message: "NIDN, nama, dan prodi wajib diisi" },
        { status: 400 }
      );
    }

    const [result] = await pool.execute(
      `INSERT INTO dosen (nidn, nama, prodi, email) VALUES (?, ?, ?, ?)`,
      [nidn, nama, prodi, email || ""]
    );

    return NextResponse.json(
      { message: "Data dosen berhasil ditambahkan", result },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal menambahkan data. Periksa kemungkinan NIDN duplikat." },
      { status: 500 }
    );
  }
}