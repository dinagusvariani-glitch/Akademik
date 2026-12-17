// app/nilai/page.tsx
import Link from "next/link";

interface Nilai {
  tahun: string;
  nim: string;
  nama: string;
  tugas: number;
  uts: number;
  uas: number;
}

const daftarNilai: Nilai[] = [
  {
    tahun: "2026",
    nim: "258320711008",
    nama: "Muhammad Maulana Ikhlas",
    tugas: 90,
    uts: 85,
    uas: 95,
  },
  {
    tahun: "2026",
    nim: "258320711006",
    nama: "Rahimin",
    tugas: 50,
    uts: 70,
    uas: 60,
  },
  {
    tahun: "2026",
    nim: "258320711003",
    nama: "Windu Novelia",
    tugas: 87,
    uts: 85,
    uas: 95,
  },
  {
    tahun: "2026",
    nim: "IF24001",
    nama: "Citra Lestari",
    tugas: 85,
    uts: 88,
    uas: 90,
  },
  {
    tahun: "2026",
    nim: "BD24001",
    nama: "Dimas Saputra",
    tugas: 60,
    uts: 65,
    uas: 60,
  },
  {
    tahun: "2026",
    nim: "IF24002",
    nama: "Eka Wulandari",
    tugas: 75,
    uts: 75,
    uas: 80,
  },
  {
    tahun: "2026",
    nim: "SI24003",
    nama: "Fajar Nugraha",
    tugas: 95,
    uts: 92,
    uas: 90,
  },
];

export default function NilaiPage() {
  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h1 className="h3 mb-1">Data Nilai Mahasiswa</h1>
          <p className="text-muted mb-0">Rekapitulasi perhitungan nilai akhir.</p>
        </div>
        <Link href="/dashboard" className="btn btn-secondary btn-sm">
          Kembali ke Dashboard
        </Link>
      </div>

      <div className="card card-primary">
        <div className="card-header">
          <h3 className="card-title">Daftar Nilai</h3>
        </div>
        <div className="card-body table-responsive p-0">
          <table className="table table-bordered table-striped table-hover mb-0">
            <thead className="thead-light">
              <tr>
                <th>Tahun</th>
                <th>NIM</th>
                <th>Nama</th>
                <th>Tugas</th>
                <th>UTS</th>
                <th>UAS</th>
                <th>Nilai Akhir</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {daftarNilai.map((data, index) => {
                const nilaiAkhir =
                  0.2 * data.tugas + 0.35 * data.uts + 0.45 * data.uas;

                let keterangan = "";
                let badgeClass = "";

                if (nilaiAkhir >= 85) {
                  keterangan = "Terpuji";
                  badgeClass = "badge badge-success";
                } else if (nilaiAkhir >= 65) {
                  keterangan = "Sangat Memuaskan";
                  badgeClass = "badge badge-primary";
                } else {
                  keterangan = "Ulang Lagi";
                  badgeClass = "badge badge-danger";
                }

                return (
                  <tr key={index}>
                    <td>{data.tahun}</td>
                    <td>
                      <strong>{data.nim}</strong>
                    </td>
                    <td>{data.nama}</td>
                    <td>{data.tugas}</td>
                    <td>{data.uts}</td>
                    <td>{data.uas}</td>
                    <td>
                      <strong>{nilaiAkhir.toFixed(2)}</strong>
                    </td>
                    <td>
                      <span className={badgeClass}>{keterangan}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}