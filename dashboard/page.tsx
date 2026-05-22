import GetMeApi from "@/services/getMe"
import { GetMe } from "@/types/getMe";
import { redirect } from "next/navigation";

const dashboardPage = async () => {

    let nama = '';
    let role = '';

    const response = await GetMeApi();

    if (!response.status) {
        redirect('/admin/dashboard');
    } else {
        nama = response.data?.name || '';
        role = response.data?.user?.role || '';
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-white to-cyan-100 p-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    Dashboard PDAM
                </h1>

                <p className="text-slate-500 mt-1">
                    Selamat datang di halaman admin PDAM
                </p>
            </div>
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-white p-7 mb-6">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-2xl flex items-center justify-center text-white shadow-md">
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
                                d="M15.59 14.37a6 6 0 10-8.48 0m8.48 0A5.98 5.98 0 0112 15.75a5.98 5.98 0 01-3.59-1.38m7.18 0a5.98 5.98 0 013.59 5.13.75.75 0 01-.75.75H5.57a.75.75 0 01-.75-.75 5.98 5.98 0 013.59-5.13"
                            />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">
                            Welcome, {nama}
                        </h2>

                        <p className="text-slate-500 text-sm">
                            Anda login sebagai {role}
                        </p>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg border border-white p-6">
                    <h3 className="text-lg font-semibold text-slate-800 mb-5">
                        Informasi Admin
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-slate-500">
                                Nama Admin
                            </p>
                            <div className="mt-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-700 font-medium">
                                {nama}
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500">
                                Role
                            </p>
                            <div className="mt-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-700 font-medium">
                                {role}
                            </div>
                        </div>

                    </div>
                </div>

                <div className="bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-3xl shadow-lg p-6 text-white">
                    <h3 className="text-lg font-semibold mb-3">
                        Sistem Admin PDAM
                    </h3>

                    <p className="text-sm text-white/90 leading-relaxed">
                        Dashboard ini digunakan untuk mengelola data pelanggan,
                        tagihan air, laporan pembayaran, dan informasi lainnya
                        pada sistem PDAM.
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm">
                        <div className="w-3 h-3 rounded-full bg-white animate-pulse"></div>
                        <span>Sistem aktif dan berjalan normal</span>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default dashboardPage