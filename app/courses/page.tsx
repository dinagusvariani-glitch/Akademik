import Link from "next/link";

type Course = {
  code: string;
  name: string;
  sks: number;
  lecturer: string;
};

const courses: Course[] = [
  {
    code: "PTI201",
    name: "Pemrograman Berorientasi Objek",
    sks: 3,
    lecturer: "Amuharnis, M.Kom",
  },
  {
    code: "PTI202",
    name: "Pengembangan Web Modern",
    sks: 3,
    lecturer: "Amuharnis, M.Kom",
  },
  {
    code: "PTI203",
    name: "Basis Data & ORM",
    sks: 3,
    lecturer: "Tim Dosen PTI",
  },
];

export default function CoursesPage() {
  const totalSks = courses.reduce((sum, item) => sum + item.sks, 0);

  return (
    <div className="container-fluid py-4">
      {/* Header Halaman */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
        <div>
          <span className="badge badge-primary mb-1">AKADEMIK</span>
          <h1 className="h3 mb-1 font-weight-bold text-dark">
            Daftar Mata Kuliah
          </h1>
          <p className="text-muted mb-0">
            Mata kuliah semester ini beserta bobot SKS dan dosen pengampu.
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
              <h3>{courses.length}</h3>
              <p>Total Mata Kuliah</p>
            </div>
            <div className="icon">
              <i className="fas fa-book"></i>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="small-box bg-success">
            <div className="inner">
              <h3>{totalSks}</h3>
              <p>Total Beban SKS</p>
            </div>
            <div className="icon">
              <i className="fas fa-layer-group"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Card Tabel Mata Kuliah */}
      <div className="card card-primary card-outline shadow-sm">
        <div className="card-header">
          <h3 className="card-title">
            <i className="fas fa-list mr-2"></i>
            Tabel Mata Kuliah
          </h3>
        </div>

        <div className="card-body table-responsive p-0">
          <table className="table table-bordered table-striped table-hover mb-0">
            <thead className="bg-light">
              <tr>
                <th style={{ width: "130px" }}>Kode MK</th>
                <th>Nama Mata Kuliah</th>
                <th style={{ width: "130px" }}>SKS</th>
                <th>Dosen Pengampu</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <tr key={course.code}>
                  <td>
                    <span className="badge badge-dark px-2 py-1">
                      {course.code}
                    </span>
                  </td>
                  <td className="font-weight-bold text-dark">{course.name}</td>
                  <td>
                    <span className="badge badge-info">{course.sks} SKS</span>
                  </td>
                  <td>
                    <i className="fas fa-chalkboard-teacher text-muted mr-1"></i>
                    {course.lecturer}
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