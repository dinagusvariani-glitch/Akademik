"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type LaporanRow = Record<string, string | number>;

export default function LaporanPage() {
  const [jenis, setJenis] = useState<"mahasiswa" | "dosen" | "jadwal">("mahasiswa");
  const [rows, setRows] = useState<LaporanRow[]>([]);

  useEffect(() => {
    let active = true;
    fetch(`/api/${jenis}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data)) setRows(data);
        else setRows([]);
      });
    return () => {
      active = false;
    };
  }, [jenis]);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3 d-print-none">
        <h2>Laporan Akademik</h2>
        <div>
          <button onClick={() => window.print()} className="btn btn-success btn-sm mr-2">
            <i className="fas fa-print mr-1"></i> Cetak Laporan
          </button>
          <Link href="/dashboard" className="btn btn-secondary btn-sm">
            Kembali ke Dashboard
          </Link>
        </div>
      </div>

      <div className="mb-3 d-print-none">
        <button
          onClick={() => setJenis("mahasiswa")}
          className={`btn btn-sm mr-2 ${jenis === "mahasiswa" ? "btn-primary" : "btn-outline-primary"}`}
        >
          Laporan Mahasiswa
        </button>
        <button
          onClick={() => setJenis("dosen")}
          className={`btn btn-sm mr-2 ${jenis === "dosen" ? "btn-primary" : "btn-outline-primary"}`}
        >
          Laporan Dosen
        </button>
        <button
          onClick={() => setJenis("jadwal")}
          className={`btn btn-sm ${jenis === "jadwal" ? "btn-primary" : "btn-outline-primary"}`}
        >
          Laporan Jadwal
        </button>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title text-uppercase">Laporan Data {jenis}</h3>
        </div>
        <div className="card-body">
          <table className="table table-bordered">
            <thead>
              {jenis === "mahasiswa" && (
                <tr>
                  <th>No</th>
                  <th>NIM</th>
                  <th>Nama</th>
                  <th>Prodi</th>
                  <th>Email</th>
                </tr>
              )}
              {jenis === "dosen" && (
                <tr>
                  <th>No</th>
                  <th>NIDN</th>
                  <th>Nama</th>
                  <th>Prodi</th>
                  <th>Email</th>
                </tr>
              )}
              {jenis === "jadwal" && (
                <tr>
                  <th>No</th>
                  <th>Matakuliah</th>
                  <th>Dosen</th>
                  <th>Hari</th>
                  <th>Jam</th>
                  <th>Ruangan</th>
                </tr>
              )}
            </thead>
            <tbody>
              {rows.map((item, idx) => (
                <tr key={item.id ?? idx}>
                  <td>{idx + 1}</td>
                  {jenis === "mahasiswa" && (
                    <>
                      <td>{item.nim}</td>
                      <td>{item.nama}</td>
                      <td>{item.prodi}</td>
                      <td>{item.email}</td>
                    </>
                  )}
                  {jenis === "dosen" && (
                    <>
                      <td>{item.nidn}</td>
                      <td>{item.nama}</td>
                      <td>{item.prodi}</td>
                      <td>{item.email}</td>
                    </>
                  )}
                  {jenis === "jadwal" && (
                    <>
                      <td>{item.matakuliah}</td>
                      <td>{item.dosen}</td>
                      <td>{item.hari}</td>
                      <td>{item.jam}</td>
                      <td>{item.ruangan}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}