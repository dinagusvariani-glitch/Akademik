"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

type NavbarProps = {
  role: "admin" | "user";
};

export default function Navbar({ role }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const menus = [
    { label: "Dashboard", href: "/dashboard", roles: ["admin", "user"] },
    { label: "Prodi", href: "/prodi", roles: ["admin", "user"] },
    { label: "Mahasiswa", href: "/mahasiswa", roles: ["admin", "user"] },
    { label: "Dosen", href: "/dosen", roles: ["admin", "user"] },
    { label: "Matakuliah", href: "/courses", roles: ["admin", "user"] },
    { label: "Jadwal", href: "/jadwal", roles: ["admin", "user"] },
    { label: "Nilai", href: "/nilai", roles: ["admin", "user"] },
    { label: "Laporan", href: "/laporan", roles: ["admin", "user"] },
    { label: "Manajemen User", href: "/users", roles: ["admin"] }, // khusus admin
  ];

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-800 text-white flex flex-col justify-between p-4">
      <div>
        <p className="text-xs uppercase text-slate-400 mb-3 px-2">Menu Akademik</p>
        <nav className="flex flex-col gap-1">
          {menus
            .filter((item) => item.roles.includes(role))
            .map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded text-sm ${
                    active ? "bg-blue-600 text-white font-semibold" : "text-slate-200 hover:bg-slate-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
        </nav>
      </div>

      <button
        onClick={handleLogout}
        className="w-full text-left px-3 py-2 rounded text-sm bg-red-600 hover:bg-red-700 text-white mt-6"
      >
        Logout
      </button>
    </aside>
  );
}