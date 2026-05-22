"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminSidebar({
  children,
}: {
  children: React.ReactNode;
}) {

  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-cyan-100">

      {/* Mobile Navbar */}
      <div className="md:hidden flex items-center justify-between bg-white/90 backdrop-blur-sm border-b border-slate-200 px-4 py-4 shadow-sm">
        <div>
          <h1 className="font-bold text-slate-800">
            PDAM Admin
          </h1>

          <p className="text-xs text-slate-500">
            Dashboard Panel
          </p>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white flex items-center justify-center shadow-md"
        >
          ☰
        </button>
      </div>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-72
          bg-white/90 backdrop-blur-sm border-r border-white shadow-xl
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        {/* Header */}
        <div className="p-6 border-b border-slate-200">

          <h1 className="text-2xl font-bold text-slate-800">
            PDAM Admin
          </h1>

          <p className="text-sm text-slate-500 mt-1">
            Management System
          </p>

        </div>

        {/* Menu */}
        <nav className="p-5 space-y-3">

          <Link
            href="/admin/dashboard"
            className="block px-4 py-3 rounded-2xl text-slate-700 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-500 hover:text-white transition font-medium"
          >
            Dashboard
          </Link>

          <Link
            href="/admin/services"
            className="block px-4 py-3 rounded-2xl text-slate-700 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-500 hover:text-white transition font-medium"
          >
            Services
          </Link>

          <Link
            href="/admin/customer"
            className="block px-4 py-3 rounded-2xl text-slate-700 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-500 hover:text-white transition font-medium"
          >
            Customer
          </Link>

          <Link
            href="/admin/bills"
            className="block px-4 py-3 rounded-2xl text-slate-700 hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-500 hover:text-white transition font-medium"
          >
            Bills
          </Link>

        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 w-full p-5 border-t border-slate-200">
          <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl p-4 text-white shadow-md">
            <p className="font-semibold text-sm">
              Sistem PDAM
            </p>

            <p className="text-xs text-white/90 mt-1">
              Dashboard admin pengelolaan layanan air.
            </p>
          </div>
        </div>

      </aside>

      {/* Main Content */}
      <main className="md:ml-72 p-5">
        {children}
      </main>

    </div>
  );
}