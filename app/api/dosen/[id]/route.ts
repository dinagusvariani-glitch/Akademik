import { NextResponse } from "next/server";
import pool from "@/lib/db";

// UPDATE: Mengubah data dosen
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { nidn, nama, prodi, email } = await request.json();

    if (!nidn || !nama || !prodi) {
      return NextResponse.json(
        { message: "NIDN, nama, dan prodi wajib diisi" },
        { status: 400 }
      );
    }

    await pool.execute(
      `UPDATE dosen SET nidn = ?, nama = ?, prodi = ?, email = ? WHERE id = ?`,
      [nidn, nama, prodi, email || "", id]
    );

    return NextResponse.json({ message: "Data dosen berhasil diupdate" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal mengupdate data dosen" },
      { status: 500 }
    );
  }
}

// DELETE: Menghapus data dosen
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await pool.execute("DELETE FROM dosen WHERE id = ?", [id]);
    return NextResponse.json({ message: "Data dosen berhasil dihapus" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Gagal menghapus data dosen" },
      { status: 500 }
    );
  }
}