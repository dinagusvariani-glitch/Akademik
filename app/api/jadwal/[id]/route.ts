import { NextResponse } from "next/server";
import pool from "@/lib/db";

// UPDATE: Mengubah jadwal
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { matakuliah, dosen, hari, jam, ruangan } = await request.json();

    if (!matakuliah || !dosen || !hari || !jam || !ruangan) {
      return NextResponse.json(
        { message: "Semua field wajib diisi" },
        { status: 400 }
      );
    }

    await pool.execute(
      `UPDATE jadwal SET matakuliah = ?, dosen = ?, hari = ?, jam = ?, ruangan = ? WHERE id = ?`,
      [matakuliah, dosen, hari, jam, ruangan, id]
    );

    return NextResponse.json({ message: "Jadwal berhasil diupdate" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal mengupdate jadwal" },
      { status: 500 }
    );
  }
}

// DELETE: Menghapus jadwal
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await pool.execute("DELETE FROM jadwal WHERE id = ?", [id]);
    return NextResponse.json({ message: "Jadwal berhasil dihapus" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal menghapus jadwal" },
      { status: 500 }
    );
  }
}