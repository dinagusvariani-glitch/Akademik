"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Jadwal = {
  id: number;
  matakuliah: string;
  dosen: string;
  hari: string;
  jam: string;
  ruangan: string;
};

const initialForm = { matakuliah: "", dosen: "", hari: "", jam: "", ruangan: "" };

export default function JadwalPage() {
  const [data, setData] = useState<Jadwal[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState<number | null>(null);

  const loadData = async () => {
    const res = await fetch("/api/jadwal");
    const json = await res.json();
    if (Array.isArray(json)) setData(json);
  };

  useEffect(() => {
    let active = true;
    fetch("/api/jadwal")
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
    const url = editId ? `/api/jadwal/${editId}` : "/api/jadwal";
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

  const handleEdit = (item: Jadwal) => {
    setEditId(item.id);
    setForm({
      matakuliah: item.matakuliah,
      dosen: item.dosen,
      hari: item.hari,
      jam: item.jam,
      ruangan: item.ruangan,
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Hapus jadwal ini?")) return;
    await fetch(`/api/jadwal/${id}`, { method: "DELETE" });
    loadData();
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Jadwal Kuliah</h2>
        <Link href="/dashboard" className="btn btn-secondary btn-sm">
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="card card-primary mb-4">
        <div className="card-header">
          <h3 className="card-title">{editId ? "Edit Jadwal" : "Tambah Jadwal"}</h3>
        </div>
        <form onSubmit={handleSubmit} className="card-body">
          <div className="row">
            <div className="col-md-3 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Matakuliah"
                value={form.matakuliah}
                onChange={(e) => setForm({ ...form, matakuliah: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Dosen Pengampu"
                value={form.dosen}
                onChange={(e) => setForm({ ...form, dosen: e.target.value })}
                required
              />
            </div>
            <div className="col-md-2 mb-2">
              <select
                className="form-control"
                value={form.hari}
                onChange={(e) => setForm({ ...form, hari: e.target.value })}
                required
              >
                <option value="">Pilih Hari</option>
                <option value="Senin">Senin</option>
                <option value="Selasa">Selasa</option>
                <option value="Rabu">Rabu</option>
                <option value="Kamis">Kamis</option>
                <option value="Jumat">Jumat</option>
                <option value="Sabtu">Sabtu</option>
              </select>
            </div>
            <div className="col-md-2 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Jam (08:00-10:00)"
                value={form.jam}
                onChange={(e) => setForm({ ...form, jam: e.target.value })}
                required
              />
            </div>
            <div className="col-md-2 mb-2">
              <input
                type="text"
                className="form-control"
                placeholder="Ruangan"
                value={form.ruangan}
                onChange={(e) => setForm({ ...form, ruangan: e.target.value })}
                required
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
                <th>Matakuliah</th>
                <th>Dosen</th>
                <th>Hari</th>
                <th>Jam</th>
                <th>Ruangan</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, idx) => (
                <tr key={item.id}>
                  <td>{idx + 1}</td>
                  <td>{item.matakuliah}</td>
                  <td>{item.dosen}</td>
                  <td>{item.hari}</td>
                  <td>{item.jam}</td>
                  <td>{item.ruangan}</td>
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