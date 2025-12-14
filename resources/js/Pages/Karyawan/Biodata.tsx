import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Profile() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Biodata Karyawan
                </h2>
            }
        >
            <Head title="Profil Karyawan" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                        {/* Kiri: Foto dan Informasi Singkat */}
                        <div className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
                            <div className="border border-dashed rounded-lg p-2">
                                <img
                                    src="/storage/formal-photo.jpg" // Sesuaikan path gambar
                                    alt="Formal Photo"
                                    className="h-60 w-auto object-cover"
                                />
                                <p className="text-xs text-center text-gray-500 mt-1">
                                    Click to select formal photo
                                </p>
                            </div>

                            <h3 className="mt-4 text-lg font-semibold text-center">
                                Vemas Rachmadani Sofiyullah
                            </h3>

                            <div className="mt-4 w-full space-y-3 text-sm">
                                <div className="flex items-center">
                                    <span className="w-1/3 font-medium">ID Karyawan</span>
                                    <input value="Nu-088" readOnly className="w-2/3 rounded border-gray-300 bg-gray-100" />
                                </div>
                                <div className="flex items-center">
                                    <span className="w-1/3 font-medium">Divisi</span>
                                    <input value="Operasional" readOnly className="w-2/3 rounded border-gray-300 bg-gray-100" />
                                </div>
                                <div className="flex items-center">
                                    <span className="w-1/3 font-medium">Jabatan</span>
                                    <input value="Magang" readOnly className="w-2/3 rounded border-gray-300 bg-gray-100" />
                                </div>
                                <div className="flex items-center">
                                    <span className="w-1/3 font-medium">Status</span>
                                    <input value="Magang / Intern" readOnly className="w-2/3 rounded border-gray-300 bg-gray-100" />
                                </div>
                                <div className="flex items-center">
                                    <span className="w-1/3 font-medium">Bekerja Sejak</span>
                                    <input value="July 2025" readOnly className="w-2/3 rounded border-gray-300 bg-gray-100" />
                                </div>
                            </div>

                            <button className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                                Edit Biodata
                            </button>
                        </div>

                        {/* Kanan: Biodata Lengkap */}
                        <div className="bg-white rounded-lg shadow p-4 lg:col-span-2">
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2">
                                    <span>👤</span>
                                    <input value="Vemas Rachmadani Sofiyullah" readOnly className="w-full rounded border-gray-300 bg-gray-100" />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <span>📅</span>
                                    <input value="Mojokerto" readOnly className="w-1/2 rounded border-gray-300 bg-gray-100" />
                                    <input value="28 August 2003" readOnly className="w-1/2 rounded border-gray-300 bg-gray-100" />
                                </div>

                                <div className="flex items-start space-x-2">
                                    <span>📍</span>
                                    <textarea
                                        value="Dusun Balongsongo Desa Canggu Kecamatan Jetis Kab Mojokerto"
                                        readOnly
                                        className="w-full rounded border-gray-300 bg-gray-100"
                                    />
                                </div>

                                <div className="flex items-start space-x-2">
                                    <span>🏠</span>
                                    <textarea
                                        value="Jl. Sambisari III No.5, Lontar, Kec. Sambikerep, Surabaya, Jawa Timur 60216"
                                        readOnly
                                        className="w-full rounded border-gray-300 bg-gray-100"
                                    />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <span>@</span>
                                    <input value="vemasrachmadani97@gmail.com" readOnly className="w-full rounded border-gray-300 bg-gray-100" />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <span>🕌</span>
                                    <input value="Islam" readOnly className="w-full rounded border-gray-300 bg-gray-100" />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <span>👕</span>
                                    <input value="L (Panjang:73, Lebar:53, Lengan:59)" readOnly className="w-full rounded border-gray-300 bg-gray-100" />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <span>📱</span>
                                    <input value="081249651785" readOnly className="w-full rounded border-gray-300 bg-gray-100" />
                                </div>

                                <div className="flex items-center space-x-2">
                                    <span>💬</span>
                                    <input value="081249651785" readOnly className="w-full rounded border-gray-300 bg-gray-100" />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
