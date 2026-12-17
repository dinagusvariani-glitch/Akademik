"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface UserItem {
  id?: number;
  email: string;
  password?: string;
  nama: string;
  role: "admin" | "user";
}

export default function UsersPage() {
  const [users, setUsers] = useState<UserItem[]>([]);
  const [form, setForm] = useState<UserItem>({
    email: "",
    password: "",
    nama: "",
    role: "user",
  });
  const [editId, setEditId] = useState<number | null>(null);

  const fetchUsers = async () => {
    const res = await fetch("/api/users");
    const data = await res.json();
    if (Array.isArray(data)) setUsers(data);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data)) setUsers(data);
      });
    return () => {
      active = false;
    };
  }, []);

  const resetForm = () => {
    setForm({ email: "", password: "", nama: "", role: "user" });
    setEditId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editId !== null ? `/api/users/${editId}` : "/api/users";
    const method = editId !== null ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      resetForm();
      fetchUsers();
    } else {
      const err = await res.json();
      alert(err.message || err.error || "Gagal menyimpan data user");
    }
  };

  const handleEdit = (u: UserItem) => {
    setEditId(u.id || null);
    setForm({
      email: u.email,
      password: "",
      nama: u.nama,
      role: u.role,
    });
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (confirm("Hapus user ini?")) {
      await fetch(`/api/users/${id}`, { method: "DELETE" });
      fetchUsers();
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h3 font-weight-bold">Manajemen User</h1>
          <p className="text-muted mb-0">
            Kelola data pengguna di database akademikdb
          </p>
        </div>
        <Link href="/dashboard" className="btn btn-secondary btn-sm">
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="card mb-4">
        <div className="card-header">
          <h2 className="h6 mb-0">
            {editId !== null ? "Edit User" : "Tambah User"}
          </h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit} className="row align-items-end">
            <div className="col-md-3 form-group">
              <label>Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="form-control"
              />
            </div>

            <div className="col-md-3 form-group">
              <label>
                Password {editId !== null && "(Kosongkan jika tetap)"}
              </label>
              <input
                type="password"
                value={form.password || ""}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required={editId === null}
                className="form-control"
              />
            </div>

            <div className="col-md-3 form-group">
              <label>Nama Lengkap</label>
              <input
                type="text"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                required
                className="form-control"
              />
            </div>

            <div className="col-md-3 form-group">
              <label>Role</label>
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value as "admin" | "user" })
                }
                className="form-control"
              >
                <option value="admin">admin</option>
                <option value="user">user</option>
              </select>
            </div>

            <div className="col-12 d-flex">
              <button type="submit" className="btn btn-primary mr-2">
                {editId !== null ? "Update" : "Simpan"}
              </button>
              {editId !== null && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn btn-secondary"
                >
                  Batal
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-body table-responsive">
          <table className="table table-bordered table-striped mb-0">
            <thead>
              <tr>
                <th>No</th>
                <th>Email</th>
                <th>Nama</th>
                <th>Role</th>
                <th className="text-center">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted">
                    Belum ada data user.
                  </td>
                </tr>
              ) : (
                users.map((u, i) => (
                  <tr key={u.id}>
                    <td>{i + 1}</td>
                    <td>{u.email}</td>
                    <td>{u.nama}</td>
                    <td className="text-uppercase">{u.role}</td>
                    <td className="text-center">
                      <button
                        onClick={() => handleEdit(u)}
                        className="btn btn-warning btn-sm mr-2"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(u.id)}
                        className="btn btn-danger btn-sm"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}