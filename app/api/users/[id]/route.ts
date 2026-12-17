import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { email, password, nama, role } = await request.json();

    if (password && password.trim() !== "") {
      await pool.execute(
        "UPDATE users SET email = ?, password = ?, nama = ?, role = ? WHERE id = ?",
        [email, password, nama, role, id]
      );
    } else {
      await pool.execute(
        "UPDATE users SET email = ?, nama = ?, role = ? WHERE id = ?",
        [email, nama, role, id]
      );
    }

    return NextResponse.json({ message: "User berhasil diupdate" });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal mengupdate user";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await pool.execute("DELETE FROM users WHERE id = ?", [id]);
    return NextResponse.json({ message: "User berhasil dihapus" });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Gagal menghapus user";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}