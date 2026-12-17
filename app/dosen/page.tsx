"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Dosen = {
  id: number;
  nidn: string;
  nama: string;
  prodi: string;
  email: string;
};

const initialForm = { nidn: "", nama: "", prodi: "", email: "" };

export default function DosenPage() {
  const [data, setData] = useState<Dosen[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState<number | null>(null);

  const loadData = async () => {
    const res = await fetch("/api/dosen");
    const json = await res.json();
    if (Array.isArray(json)) setData(json);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/dosen")
      .then((res) => res.json())
      .then((json) => {
        if (active && Array.isArray(json)) setData(json);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = editId ? `/api/dosen/${editId}` : "/api/dosen";
    const method = editId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (res.ok) {
      setForm(initialForm);
      setEditId(null);
      loadData();
    } else {
      const err = await res.json();
      alert(err.message || "Terjadi kesalahan");
    }
  };

  const handleEdit = (item: Dosen) => {
    setEditId(item.id);
    setForm({
      nidn: item.nidn,
      nama: item.nama,
      prodi: item.prodi,
      email: item.email || "",
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus data dosen ini?")) return;
    await fetch(`/api/dosen/${id}`, { method: "DELETE" });
    loadData();
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Data Dosen</h2>
        <Link href="/dashboard" className="btn btn-secondary btn-sm">
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="card card-primary mb-4">
        <div className="card-header">
          <h3 className="card-title">{editId ? "Edit Dosen" : "Tambah Dosen"}</h3>
        </div>
        <form onSubmit={handleSubmit} className="card-body">
          <div className="row">
            <div className="col-md-3 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="NIDN"
                value={form.nidn}
                onChange={(e) => setForm({ ...form, nidn: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Nama Dosen"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Prodi"
                value={form.prodi}
                onChange={(e) => setForm({ ...form, prodi: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3 mb-2">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary mt-2">
            {editId ? "Update" : "Simpan"}
          </button>
          {editId && (
            <button
              type="button"
              className="btn btn-secondary mt-2 ml-2"
              onClick={() => {
                setEditId(null);
                setForm(initialForm);
              }}
            >
              Batal
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <div className="card-body">
          <table className="table table-bordered table-striped">
            <thead>
              <tr>
                <th>No</th>
                <th>NIDN</th>
                <th>Nama</th>
                <th>Prodi</th>
                <th>Email</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, idx) => (
                <tr key={item.id}>
                  <td>{idx + 1}</td>
                  <td>{item.nidn}</td>
                  <td>{item.nama}</td>
                  <td>{item.prodi}</td>
                  <td>{item.email}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(item)}
                      className="btn btn-warning btn-sm mr-1"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="btn btn-danger btn-sm"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}