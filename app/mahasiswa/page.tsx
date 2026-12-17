"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Mahasiswa = {
  id: number;
  nim: string;
  nama: string;
  prodi: string;
  email: string;
};

const initialForm = {
  nim: "",
  nama: "",
  prodi: "",
  email: "",
};

export default function MahasiswaPage() {
  const [data, setData] = useState<Mahasiswa[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  // READ
  async function loadData() {
    const response = await fetch("/api/mahasiswa");
    const result = await response.json();

    if (response.ok) {
      setData(result);
    } else {
      setPesan(result.message || "Gagal mengambil data");
    }
  }

  useEffect(() => {
    let batal = false;

    fetch("/api/mahasiswa")
      .then(async (response) => {
        const result = await response.json();
        if (batal) return;

        if (response.ok) {
          setData(result);
        } else {
          setPesan(result.message || "Gagal mengambil data");
        }
      })
      .catch(() => {
        if (!batal) setPesan("Gagal terhubung ke server");
      });

    return () => {
      batal = true;
    };
  }, []);

  // CREATE dan UPDATE
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const url = editId ? `/api/mahasiswa/${editId}` : "/api/mahasiswa";
      const method = editId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (response.ok) {
        setPesan(result.message);
        setForm(initialForm);
        setEditId(null);
        loadData();
      } else {
        setPesan(result.message || "Operasi gagal");
      }
    } catch {
      setPesan("Terjadi kesalahan saat menyimpan data");
    } finally {
      setLoading(false);
    }
  }

  // EDIT
  function handleEdit(item: Mahasiswa) {
    setForm({
      nim: item.nim,
      nama: item.nama,
      prodi: item.prodi,
      email: item.email,
    });
    setEditId(item.id);
    setPesan("");
  }

  // DELETE
  async function handleDelete(id: number) {
    const yakin = confirm("Yakin ingin menghapus data ini?");
    if (!yakin) return;

    const response = await fetch(`/api/mahasiswa/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    setPesan(result.message);
    loadData();
  }

  return (
    <div className="container-fluid py-4">
      {/* Header Halaman */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="badge badge-primary mb-1">AKADEMIK</span>
          <h1 className="h3 mb-1 font-weight-bold text-dark">
            Manajemen Data Mahasiswa
          </h1>
          <p className="text-muted mb-0">
            Tambah, ubah, dan hapus data mahasiswa.
          </p>
        </div>
        <div className="mt-3 mt-md-0">
          <Link href="/dashboard" className="btn btn-outline-primary btn-sm">
            <i className="fas fa-arrow-left mr-1"></i> Kembali ke Dashboard
          </Link>
        </div>
      </div>

      {/* Ringkasan Info Box */}
      <div className="row mb-3">
        <div className="col-md-6">
          <div className="small-box bg-info">
            <div className="inner">
              <h3>{data.length}</h3>
              <p>Total Mahasiswa</p>
            </div>
            <div className="icon">
              <i className="fas fa-user-graduate"></i>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="small-box bg-success">
            <div className="inner">
              <h3>4</h3>
              <p>Program Studi Tersedia</p>
            </div>
            <div className="icon">
              <i className="fas fa-university"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Pesan Notifikasi */}
      {pesan && (
        <div className="alert alert-info alert-dismissible fade show" role="alert">
          <i className="fas fa-info-circle mr-2"></i>
          {pesan}
          <button
            type="button"
            className="close"
            onClick={() => setPesan("")}
            aria-label="Close"
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      )}

      {/* FORM MAHASISWA */}
      <div className="card card-primary card-outline shadow-sm mb-4">
        <div className="card-header">
          <h3 className="card-title">
            <i className="fas fa-user-plus mr-2"></i>
            {editId ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
          </h3>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="card-body">
            <div className="row">
              <div className="col-md-6 form-group">
                <label>NIM</label>
                <input
                  type="text"
                  placeholder="NIM"
                  value={form.nim}
                  onChange={(e) => setForm({ ...form, nim: e.target.value })}
                  className="form-control"
                  required
                />
              </div>

              <div className="col-md-6 form-group">
                <label>Nama Mahasiswa</label>
                <input
                  type="text"
                  placeholder="Nama Mahasiswa"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  className="form-control"
                  required
                />
              </div>

              <div className="col-md-6 form-group">
                <label>Program Studi</label>
                <select
                  value={form.prodi}
                  onChange={(e) => setForm({ ...form, prodi: e.target.value })}
                  className="form-control"
                  required
                >
                  <option value="">Pilih Program Studi</option>
                  <option value="Pendidikan Teknologi Informasi">
                    Pendidikan Teknologi Informasi
                  </option>
                  <option value="Sistem Informasi">Sistem Informasi</option>
                  <option value="Informatika">Informatika</option>
                  <option value="Bisnis Digital">Bisnis Digital</option>
                </select>
              </div>

              <div className="col-md-6 form-group">
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="form-control"
                  required
                />
              </div>
            </div>
          </div>

          <div className="card-footer">
            <button
              type="submit"
              className="btn btn-primary mr-2"
              disabled={loading}
            >
              <i className="fas fa-save mr-1"></i>
              {loading ? "Menyimpan..." : editId ? "Update Data" : "Simpan Data"}
            </button>

            {editId && (
              <button
                type="button"
                onClick={() => {
                  setForm(initialForm);
                  setEditId(null);
                }}
                className="btn btn-secondary"
              >
                <i className="fas fa-times mr-1"></i> Batal
              </button>
            )}
          </div>
        </form>
      </div>

      {/* TABEL MAHASISWA */}
      <div className="card card-primary card-outline shadow-sm">
        <div className="card-header">
          <h3 className="card-title">
            <i className="fas fa-table mr-2"></i>
            Daftar Mahasiswa
          </h3>
        </div>

        <div className="card-body table-responsive p-0">
          <table className="table table-bordered table-striped table-hover mb-0">
            <thead className="bg-light">
              <tr>
                <th style={{ width: "60px" }}>No</th>
                <th>NIM</th>
                <th>Nama</th>
                <th>Program Studi</th>
                <th>Email</th>
                <th style={{ width: "160px" }}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>
                    <strong>{item.nim}</strong>
                  </td>
                  <td className="font-weight-bold text-dark">{item.nama}</td>
                  <td>
                    <span className="badge badge-info">{item.prodi}</span>
                  </td>
                  <td>{item.email}</td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="btn btn-warning btn-sm mr-1"
                    >
                      <i className="fas fa-edit mr-1"></i>Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="btn btn-danger btn-sm"
                    >
                      <i className="fas fa-trash mr-1"></i>Hapus
                    </button>
                  </td>
                </tr>
              ))}

              {data.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">
                    Belum ada data mahasiswa
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}