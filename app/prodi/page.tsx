"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Prodi = {
  id: number;
  kode: string;
  nama_prodi: string;
  jenjang: string;
  deskripsi: string | null;
};

const initialForm = {
  kode: "",
  nama_prodi: "",
  jenjang: "S1",
  deskripsi: "",
};

export default function ProdiPage() {
  const [data, setData] = useState<Prodi[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  // READ
  async function loadData() {
    const response = await fetch("/api/prodi");
    const result = await response.json();

    if (response.ok) {
      setData(result);
    } else {
      setPesan(result.message || "Gagal mengambil data");
    }
  }

  useEffect(() => {
    let batal = false;

    fetch("/api/prodi")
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
      const url = editId ? `/api/prodi/${editId}` : "/api/prodi";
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
  function handleEdit(item: Prodi) {
    setForm({
      kode: item.kode,
      nama_prodi: item.nama_prodi,
      jenjang: item.jenjang,
      deskripsi: item.deskripsi ?? "",
    });
    setEditId(item.id);
    setPesan("");
  }

  // DELETE
  async function handleDelete(id: number) {
    const yakin = confirm("Yakin ingin menghapus data ini?");
    if (!yakin) return;

    const response = await fetch(`/api/prodi/${id}`, {
      method: "DELETE",
    });

    const result = await response.json();
    setPesan(result.message);
    loadData();
  }

  const totalS1 = data.filter((item) => item.jenjang === "S1").length;

  return (
    <div className="container-fluid py-4">
      {/* Header Halaman */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="badge badge-primary mb-1">AKADEMIK</span>
          <h1 className="h3 mb-1 font-weight-bold text-dark">
            Manajemen Data Program Studi
          </h1>
          <p className="text-muted mb-0">
            Tambah, ubah, dan hapus data program studi.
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
              <p>Total Program Studi</p>
            </div>
            <div className="icon">
              <i className="fas fa-university"></i>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="small-box bg-success">
            <div className="inner">
              <h3>{totalS1}</h3>
              <p>Program Studi Jenjang S1</p>
            </div>
            <div className="icon">
              <i className="fas fa-graduation-cap"></i>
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

      {/* FORM PRODI */}
      <div className="card card-primary card-outline shadow-sm mb-4">
        <div className="card-header">
          <h3 className="card-title">
            <i className="fas fa-edit mr-2"></i>
            {editId ? "Edit Program Studi" : "Tambah Program Studi"}
          </h3>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="card-body">
            <div className="row">
              <div className="col-md-4 form-group">
                <label>Kode Prodi</label>
                <input
                  type="text"
                  placeholder="Kode Prodi (maks. 6 karakter)"
                  maxLength={6}
                  value={form.kode}
                  onChange={(e) => setForm({ ...form, kode: e.target.value })}
                  className="form-control"
                  required
                />
              </div>

              <div className="col-md-4 form-group">
                <label>Nama Program Studi</label>
                <input
                  type="text"
                  placeholder="Nama Program Studi"
                  maxLength={50}
                  value={form.nama_prodi}
                  onChange={(e) =>
                    setForm({ ...form, nama_prodi: e.target.value })
                  }
                  className="form-control"
                  required
                />
              </div>

              <div className="col-md-4 form-group">
                <label>Jenjang</label>
                <select
                  value={form.jenjang}
                  onChange={(e) =>
                    setForm({ ...form, jenjang: e.target.value })
                  }
                  className="form-control"
                  required
                >
                  <option value="D3">D3</option>
                  <option value="S1">S1</option>
                  <option value="S2">S2</option>
                  <option value="S3">S3</option>
                </select>
              </div>

              <div className="col-12 form-group mb-0">
                <label>Deskripsi</label>
                <textarea
                  placeholder="Deskripsi (opsional)"
                  rows={3}
                  value={form.deskripsi}
                  onChange={(e) =>
                    setForm({ ...form, deskripsi: e.target.value })
                  }
                  className="form-control"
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
              {loading
                ? "Menyimpan..."
                : editId
                ? "Update Data"
                : "Simpan Data"}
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

      {/* TABEL PRODI */}
      <div className="card card-primary card-outline shadow-sm">
        <div className="card-header">
          <h3 className="card-title">
            <i className="fas fa-table mr-2"></i>
            Daftar Program Studi
          </h3>
        </div>

        <div className="card-body table-responsive p-0">
          <table className="table table-bordered table-striped table-hover mb-0">
            <thead className="bg-light">
              <tr>
                <th style={{ width: "60px" }}>No</th>
                <th style={{ width: "120px" }}>Kode</th>
                <th>Nama Program Studi</th>
                <th style={{ width: "120px" }}>Jenjang</th>
                <th>Deskripsi</th>
                <th style={{ width: "160px" }}>Aksi</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item, index) => (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td>
                    <span className="badge badge-dark px-2 py-1">
                      {item.kode}
                    </span>
                  </td>
                  <td className="font-weight-bold text-dark">
                    {item.nama_prodi}
                  </td>
                  <td>
                    <span className="badge badge-info">{item.jenjang}</span>
                  </td>
                  <td>{item.deskripsi || "-"}</td>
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
                    Belum ada data program studi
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