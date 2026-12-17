"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasi, setKonfirmasi] = useState("");
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setPesan("");

    if (password.length < 8) {
      setPesan("Password minimal 8 karakter");
      return;
    }

    if (password !== konfirmasi) {
      setPesan("Password dan konfirmasi password tidak sama");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          email,
          password,
        }),
      });

      const data = await response.json();
      setPesan(data.message || (response.ok ? "Registrasi berhasil" : "Registrasi gagal"));

      if (response.ok) {
        setNama("");
        setEmail("");
        setPassword("");
        setKonfirmasi("");
      }
    } catch {
      setPesan("Terjadi kesalahan saat menghubungi server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="hold-transition register-page">
      <div className="register-box">
        <div className="card card-outline card-primary">
          <div className="card-header text-center">
            <h3>
              <b>Register</b> User
            </h3>
          </div>
          <div className="card-body">
            <p className="login-box-msg">Registrasi akun baru</p>

            {pesan && <div className="alert alert-info">{pesan}</div>}

            <form onSubmit={handleRegister}>
              <div className="form-group">
                <label>Nama Lengkap</label>
                <input
                  type="text"
                  className="form-control"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />
              </div>

              <div className="form-group">
                <label>Konfirmasi Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={konfirmasi}
                  onChange={(e) => setKonfirmasi(e.target.value)}
                  minLength={8}
                  required
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-block"
                disabled={loading}
              >
                {loading ? "Memproses..." : "Registrasi"}
              </button>
            </form>

            <hr />
            <p className="text-center mb-0">
              Sudah memiliki akun?
              <Link href="/login"> Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}