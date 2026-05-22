'use client';
import Link from "next/link";
import { APP_KEY, BASE_API_URL } from "@/global";
import { storeCookie } from "../../../lib/client-cookies";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

type responseLogin = {
    success: boolean;
    message: string;
    token?: string;
    role?: string;
};

const LoginPage = () => {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const router = useRouter();

    const handleSubmit = async (e: FormEvent) => {
        try {
            e.preventDefault();
            const url = `${BASE_API_URL}/auth`;
            const payload = JSON.stringify({ username, password });
            const response = await axios.post(url, payload, {
                headers: {
                    "Content-Type": "application/json",
                    'app-key': `${APP_KEY}`,
                },
            });
            const data: responseLogin = response.data;
            if (data.success == true) {
                if (data.role === 'ADMIN') {
                    toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 2000 });
                    storeCookie("token", data.token || '');
                    storeCookie("role", data.role || '');
                    setTimeout(() => router.replace(`/admin/dashboard`), 1000);
                } else {
                    toast('anda bukan admin', { hideProgressBar: true, containerId: `toastLogin`, type: "success", autoClose: 2000 });
                }
            } else {
                toast(data.message, { hideProgressBar: true, containerId: `toastLogin`, type: "warning" });
            }
        } catch (error) {
            console.log(error);
            toast(`Something wrong`, { hideProgressBar: true, containerId: `toastLogin`, type: "error" });
        }
    };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-100 via-white to-cyan-100 px-4">
        <ToastContainer containerId={`toastLogin`} />

        <div className="w-full max-w-sm">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white p-7">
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
                                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                            />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold text-slate-800">
                        Welcome Back
                    </h1>
                    <p className="text-sm text-slate-500 mt-1">
                        Login untuk masuk ke dashboard
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label
                            htmlFor="username"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Username
                        </label>

                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="Masukkan username"
                            onChange={e => setUsername(e.target.value)}
                            required
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-slate-700 mb-2"
                        >
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Masukkan password"
                                onChange={e => setPassword(e.target.value)}
                                required
                                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm pr-16 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500 hover:text-slate-700"
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:opacity-90 text-white py-3 rounded-2xl text-sm font-semibold shadow-md transition"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-sm text-slate-500">
                        Belum punya akun?{" "}
                        <Link
                            href="/admin/register"
                            className="text-cyan-600 font-semibold hover:underline"
                        >
                            Daftar disini
                        </Link>
                    </p>
                </div>

            </div>
        </div>
    </div>
);
};
export default LoginPage;