"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BASE_API_URL } from "@/global";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const RegisterPage = () => {

    const [name, setName] = useState<string>("")
    const [phone, setPhone] = useState<string>("")
    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const url = `${BASE_API_URL}/admins/`
        const payload = JSON.stringify({ name, phone, username, password })

        try {
            const response = await axios.post(url, payload, {
                headers: {
                    "Content-Type": "application/json",
                    "app-key": "91a26d88ccee18a8ae528543febebf0d5ee0cd9b"
                }
            });

            const data = response.data;

            if (data.success) {
                toast(data.message, {
                    hideProgressBar: true,
                    containerId: `toastRegister`,
                    type: "success",
                    autoClose: 2000
                });

                setTimeout(() => router.replace('/admin/login'), 2000);

            } else {
                toast(data.message, {
                    hideProgressBar: true,
                    containerId: `toastRegister`,
                    type: "warning"
                });
            }

        } catch (error) {
            toast(`Something wrong`, {
                hideProgressBar: true,
                containerId: `toastRegister`,
                type: "error"
            });
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-white to-cyan-100 px-4">
            <ToastContainer containerId={`toastRegister`} />

            <div className="w-full max-w-sm">
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white p-7">

                    {/* Header */}
                    <div className="text-center mb-7">
                        <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-cyan-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-md">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={2}
                                stroke="currentColor"
                                className="w-8 h-8"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M18 7.5v9a2.25 2.25 0 01-2.25 2.25h-7.5A2.25 2.25 0 016 16.5v-9m12 0A2.25 2.25 0 0015.75 5.25h-7.5A2.25 2.25 0 006 7.5m12 0v.75A2.25 2.25 0 0115.75 10.5h-7.5A2.25 2.25 0 016 8.25V7.5"
                                />
                            </svg>
                        </div>

                        <h1 className="text-3xl font-bold text-slate-800">
                            Create Account
                        </h1>

                        <p className="text-sm text-slate-500 mt-1">
                            Register admin account
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Name */}
                        <div>
                            <label
                                className="block text-sm font-medium text-slate-700 mb-2"
                                htmlFor="name"
                            >
                                Name
                            </label>

                            <input
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Masukkan nama"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label
                                className="block text-sm font-medium text-slate-700 mb-2"
                                htmlFor="phone"
                            >
                                Phone
                            </label>

                            <input
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
                                type="text"
                                id="phone"
                                name="phone"
                                placeholder="Masukkan nomor phone"
                            />
                        </div>

                        {/* Username */}
                        <div>
                            <label
                                className="block text-sm font-medium text-slate-700 mb-2"
                                htmlFor="username"
                            >
                                Username
                            </label>

                            <input
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
                                type="text"
                                id="username"
                                name="username"
                                placeholder="Masukkan username"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                className="block text-sm font-medium text-slate-700 mb-2"
                                htmlFor="password"
                            >
                                Password
                            </label>

                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Masukkan password"
                            />
                        </div>

                        {/* Button */}
                        <button
                            className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-90 text-white py-3 rounded-2xl text-sm font-semibold shadow-md transition"
                            type="submit"
                        >
                            Register
                        </button>
                    </form>

                    {/* Footer */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-slate-500">
                            Sudah punya akun?{" "}
                            <Link
                                href="/admin/login"
                                className="text-cyan-600 font-semibold hover:underline"
                            >
                                Login disini
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
};

export default RegisterPage;