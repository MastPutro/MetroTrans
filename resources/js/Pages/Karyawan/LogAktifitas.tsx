import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function HistoryActivity() {
    const [activities, setActivities] = useState([
        { date: '01 Juli 2025', activity: 'Login Sistem', time: '07:45' },
        { date: '01 Juli 2025', activity: 'Absensi Masuk', time: '08:00' },
        { date: '01 Juli 2025', activity: 'Absensi Pulang', time: '17:05' },
        { date: '02 Juli 2025', activity: 'Upload Laporan Shift', time: '18:20' },
    ]);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    History Activity
                </h2>
            }
        >
            <Head title="History Activity" />

            <div className="py-4">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">

                    {/* Filter */}
                    <div className="flex flex-wrap items-center gap-2">
                        <select className="rounded border-gray-300 text-sm">
                            <option value="months">Months</option>
                            <option value="weeks">Weeks</option>
                        </select>

                        <input
                            type="text"
                            value="July 2025"
                            readOnly
                            className="rounded border-gray-300"
                        />

                        <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                            👁️ Check
                        </button>
                    </div>

                    {/* Tabel Activity */}
                    <div className="overflow-x-auto rounded bg-white shadow">
                        <table className="min-w-full table-auto text-sm text-center">
                            <thead className="bg-gray-100 text-xs uppercase">
                                <tr>
                                    <th className="border p-2">Tanggal</th>
                                    <th className="border p-2">Aktivitas</th>
                                    <th className="border p-2">Waktu</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activities.length > 0 ? (
                                    activities.map((item, index) => (
                                        <tr key={index}>
                                            <td className="border p-2">{item.date}</td>
                                            <td className="border p-2">{item.activity}</td>
                                            <td className="border p-2">{item.time}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={3} className="p-4 text-gray-500">
                                            Tidak ada aktivitas ditemukan.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer */}
                    <p className="pt-8 text-center text-xs text-gray-400">
                        Copyright © Metro Transmisi Indonesia 2024
                    </p>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
