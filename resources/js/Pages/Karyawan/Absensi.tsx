import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function Absensi() {
    const [month, setMonth] = useState('July 2025');
    const [employee, setEmployee] = useState('Vemas Rachmadani Sofiyullah');

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Absensi Kehadiran Bulan Juli 2025
                </h2>
            }
        >
            <Head title="Absensi" />

            <div className="py-4">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg p-4">

                        {/* Filter */}
                        <div className="mb-4 flex items-center space-x-2">
                            <select
                                value={month}
                                onChange={(e) => setMonth(e.target.value)}
                                className="rounded border-gray-300"
                            >
                                <option>July 2025</option>
                                <option>June 2025</option>
                                {/* Tambahkan opsi lain sesuai kebutuhan */}
                            </select>

                            <div className="relative">
                                <input
                                    type="text"
                                    value={employee}
                                    onChange={(e) => setEmployee(e.target.value)}
                                    className="rounded border-gray-300 pl-2 pr-8"
                                />
                                <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
                                    👥
                                </span>
                            </div>

                            <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                                Check
                            </button>
                        </div>

                        {/* Tabel */}
                        <div className="overflow-x-auto">
                            <table className="min-w-full table-auto border text-center text-sm">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="border p-2">Date</th>
                                        <th className="border p-2">Day</th>
                                        <th className="border p-2">Shift In</th>
                                        <th className="border p-2">Shift Out</th>
                                        <th className="border p-2">Check In</th>
                                        <th className="border p-2">Check Out</th>
                                        <th className="border p-2">Total Hours</th>
                                        <th className="border p-2">Information</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Array.from({ length: 15 }).map((_, index) => (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="border p-2">{String(index + 1).padStart(2, '0')} JULI 2025</td>
                                            <td className="border p-2">
                                                {/* Simulasi hari, bisa kamu ganti dengan data asli */}
                                                {['SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU', 'MINGGU'][index % 7]}
                                            </td>
                                            <td className="border p-2"></td>
                                            <td className="border p-2"></td>
                                            <td className="border p-2"></td>
                                            <td className="border p-2"></td>
                                            <td className="border p-2"></td>
                                            <td className="border p-2">
                                                <span className="rounded bg-green-500 px-2 py-1 text-xs font-semibold text-white">
                                                    Libur
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
