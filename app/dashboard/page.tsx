import { redirect } from "next/navigation";
import Link from "next/link";
import { getSession } from "@/lib/auth";

export default async function DashboardPage() {
  const user = await getSession();

  if (!user) {
    redirect("/login");
  }

  const role = String(user.role || "user").toLowerCase();
  const isAdmin = role === "admin";

  return (
    <div className="wrapper">
      {/* Navbar Atas */}
      <nav className="main-header navbar navbar-expand navbar-white navbar-light">
        <ul className="navbar-nav">
          <li className="nav-item">
            <span className="nav-link">
              <i className="fas fa-bars"></i>
            </span>
          </li>
        </ul>
        <ul className="navbar-nav ml-auto">
          <li className="nav-item">
            <span className="nav-link">
              {String(user.nama)}{" "}
              <span className={`badge ${isAdmin ? "badge-danger" : "badge-success"} ml-1`}>
                {isAdmin ? "Admin" : "User Biasa"}
              </span>
            </span>
          </li>
          <li className="nav-item">
            <form action="/api/logout" method="POST">
              <button className="btn btn-danger btn-sm mt-1" type="submit">
                Logout
              </button>
            </form>
          </li>
        </ul>
      </nav>

      {/* Sidebar (9 Menu Sesuai Arahan Dosen) */}
      <aside className="main-sidebar sidebar-dark-primary elevation-4">
        <Link href="/dashboard" className="brand-link">
          <span className="brand-text font-weight-light">
            <b>Akademik</b> Next.js
          </span>
        </Link>

        <div className="sidebar">
          <nav className="mt-2">
            <ul className="nav nav-pills nav-sidebar flex-column" role="menu">
              <li className="nav-item">
                <Link href="/dashboard" className="nav-link active">
                  <i className="nav-icon fas fa-tachometer-alt"></i>
                  <p>Dashboard</p>
                </Link>
              </li>

              <li className="nav-header">MENU AKADEMIK</li>

              <li className="nav-item">
                <Link href="/prodi" className="nav-link">
                  <i className="nav-icon fas fa-university"></i>
                  <p>Prodi</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/mahasiswa" className="nav-link">
                  <i className="nav-icon fas fa-user-graduate"></i>
                  <p>Mahasiswa</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/dosen" className="nav-link">
                  <i className="nav-icon fas fa-chalkboard-teacher"></i>
                  <p>Dosen</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/courses" className="nav-link">
                  <i className="nav-icon fas fa-book"></i>
                  <p>Matakuliah</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/jadwal" className="nav-link">
                  <i className="nav-icon fas fa-calendar-alt"></i>
                  <p>Jadwal</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/nilai" className="nav-link">
                  <i className="nav-icon fas fa-chart-bar"></i>
                  <p>Nilai</p>
                </Link>
              </li>

              <li className="nav-item">
                <Link href="/laporan" className="nav-link">
                  <i className="nav-icon fas fa-file-alt"></i>
                  <p>Laporan</p>
                </Link>
              </li>

              {isAdmin && (
                <li className="nav-item">
                  <Link href="/users" className="nav-link">
                    <i className="nav-icon fas fa-users-cog"></i>
                    <p>Manajemen User</p>
                  </Link>
                </li>
              )}

              <li className="nav-item mt-3">
                <form action="/api/logout" method="POST">
                  <button
                    type="submit"
                    className="nav-link btn btn-link text-left text-danger w-100"
                  >
                    <i className="nav-icon fas fa-sign-out-alt"></i>
                    <p>Logout</p>
                  </button>
                </form>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      {/* Isi Dashboard: Fokus Admin vs User Biasa */}
      <div className="content-wrapper">
        <div className="content-header">
          <div className="container-fluid">
            <h1>Dashboard ({isAdmin ? "Admin" : "User Biasa"})</h1>
          </div>
        </div>

        <section className="content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-md-4">
                <div className="small-box bg-info">
                  <div className="inner">
                    <h3>{String(user.id)}</h3>
                    <p>ID User Login</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-user"></i>
                  </div>
                </div>
              </div>

              <div className="col-md-4">
                <div className={`small-box ${isAdmin ? "bg-danger" : "bg-success"}`}>
                  <div className="inner">
                    <h3>{isAdmin ? "Admin" : "User Biasa"}</h3>
                    <p>Role Akses</p>
                  </div>
                  <div className="icon">
                    <i className="fas fa-user-shield"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className={`card ${isAdmin ? "card-danger" : "card-primary"}`}>
              <div className="card-header">
                <h3 className="card-title">
                  {isAdmin ? "Informasi Dashboard Admin" : "Informasi Dashboard User Biasa"}
                </h3>
              </div>
              <div className="card-body">
                <table className="table table-bordered">
                  <tbody>
                    <tr>
                      <th style={{ width: "200px" }}>ID User</th>
                      <td>{String(user.id)}</td>
                    </tr>
                    <tr>
                      <th>Nama</th>
                      <td>{String(user.nama)}</td>
                    </tr>
                    <tr>
                      <th>Email</th>
                      <td>{String(user.email)}</td>
                    </tr>
                    <tr>
                      <th>Role</th>
                      <td>
                        <span className={`badge ${isAdmin ? "badge-danger" : "badge-success"}`}>
                          {isAdmin ? "admin" : "user"}
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th>Hak Akses</th>
                      <td>
                        {isAdmin
                          ? "Akses penuh seluruh menu akademik & Manajemen User."
                          : "Akses menu akademik standar (tanpa Manajemen User)."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>

      <footer className="main-footer">
        <strong>Sistem Informasi Akademik</strong>
        <span className="float-right">AdminLTE 3</span>
      </footer>
    </div>
  );
}