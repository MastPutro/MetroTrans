import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';

interface Absen {
    site: string;
    idcard: string;
    nama: string;
    jabatan: string;
    latitude: string;
    longitude: string;
    waktu_masuk: string | null; 
    tanggal_masuk: string;
    waktu_keluar: string;
    tanggal_keluar: string;
    status: string;
    keterangan: string;
    lama_kerja: string;
    detail_shift: string;
    telepon: string;
    foto: string;
}

interface Props extends PageProps {
    absensi: Absen[];
}

export default function Dashboard({absensi = []}: Props) {
    const [month, setMonth] = useState('July 2025');
    const user = usePage().props.auth.user;
    const [person, setPerson] = useState({
        name: user.name,
        phone: user.whatsapp,
        checkIn: '2025-07-15 06:55:46',
        photo: 'https://via.placeholder.com/120x160?text=Foto',
    });

    // Cari data absen user yang sedang login
    const userAbsenData = absensi.find(item => item.nama === user.name);

    // Tentukan tab default (tab pertama dari yang sudah absen)
    const defaultTab = absensi.length > 0 ? absensi[0].idcard : 'default-tab';
    const [activeTab, setActiveTab] = useState(defaultTab);

    const baseTabClass = "py-2 px-4 text-sm font-medium text-center border-b-2 cursor-pointer transition-colors duration-200";
    const activeTabClass = "border-blue-500 text-blue-600";
    const inactiveTabClass = "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300";

    /**
     * Fungsi untuk merender tombol Check In/Out berdasarkan status user yang login
     */
    const renderUserCheckButton = () => {
        // Jika user belum absen, tampilkan tombol Check In
        if (!userAbsenData) {
            return (
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    Check In
                </button>
            );
        }

        // Jika sudah absen, cek waktu_masuk
        if (userAbsenData.waktu_masuk) {
            const checkInTime = new Date(userAbsenData.waktu_masuk).getTime();
            const currentTime = new Date().getTime();
            const differenceInHours = (currentTime - checkInTime) / (1000 * 60 * 60);

            // Jika sudah lebih dari 6 jam, tampilkan tombol Check Out
            if (differenceInHours > 6) {
                return (
                    <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700">
                        Check Out
                    </button>
                );
            }
        }

        // Jika belum 6 jam, tidak tampilkan tombol
        return null;
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard Site Surabaya
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-4">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-6">
                    {/* Metrik */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <MetricBox title="TROUBLETICKET" value={0} color="red" />
                        <MetricBox title="MAINTENANCE REQUESTS" value={3} color="yellow" />
                        <MetricBox title="PERPINDAHAN ASSET" value={1} color="blue" />
                        <MetricBox title="KOMPLAIN PEMIRSA" value={0} color="green" />
                    </div>

                    {/* Detail Person dan Kalender */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white rounded shadow p-4 space-y-4">
                            <h3 className="text-lg font-semibold text-gray-700">Person In Charge</h3>

                            {/* Tampilkan hanya jika ada data absensi */}
                            {absensi.length > 0 ? (
                                <>
                                    {/* Tab Navigation */}
                                    <div className="border-b border-gray-200">
                                        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                                            {absensi.map((item) => (
                                                <button
                                                    key={item.idcard}
                                                    onClick={() => setActiveTab(item.idcard)}
                                                    className={`${baseTabClass} ${activeTab === item.idcard ? activeTabClass : inactiveTabClass}`}
                                                >
                                                    {item.nama}
                                                </button>
                                            ))}
                                        </nav>
                                    </div>

                                    {/* Tab Content */}
                                    <div className="mt-4">
                                        {absensi.map((item) => (
                                            activeTab === item.idcard && (
                                                <div key={item.idcard} className="flex flex-col items-center space-y-4">
                                                    <img src={person.photo} alt="Person" className="rounded shadow w-28 h-36 object-cover" />
                                                    <div className="w-full">
                                                        <label className="text-sm font-medium text-gray-600">Nama</label>
                                                        <input value={item.nama} disabled className="w-full bg-gray-100 border-gray-300 rounded mt-1 p-2" />
                                                    </div>
                                                    <div className="w-full">
                                                        <label className="text-sm font-medium text-gray-600">Telepon</label>
                                                        <input value={item.telepon} disabled className="w-full bg-gray-100 border-gray-300 rounded mt-1 p-2" />
                                                    </div>
                                                    <div className="w-full">
                                                        <label className="text-sm font-medium text-gray-600">Check In</label>
                                                        <input value={item.waktu_masuk || 'Belum Check In'} disabled className="w-full bg-gray-100 border-gray-300 rounded mt-1 p-2" />
                                                    </div>
                                                </div>
                                            )
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <p className="text-gray-500 text-center py-4">Belum ada yang absen hari ini</p>
                            )}

                            {/* Tombol Check In/Out untuk user yang login - Ditampilkan di bawah */}
                            <div className="flex justify-end w-full mt-6 pt-4 border-t border-gray-200">
                                {renderUserCheckButton()}
                            </div>
                        </div>

                        {/* Kalender */}
                        <div className="bg-white rounded shadow p-4">
                            <h3 className="text-lg font-semibold text-gray-700 mb-4">Schedule Activity</h3>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-gray-700">{month}</span>
                                <div className="space-x-2">
                                    <button className="rounded border px-2 py-1">◀</button>
                                    <button className="rounded border px-2 py-1">Today</button>
                                    <button className="rounded border px-2 py-1">▶</button>
                                </div>
                            </div>
                            <table className="w-full table-fixed text-center border">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="border p-1">Mon</th>
                                        <th className="border p-1">Tue</th>
                                        <th className="border p-1">Wed</th>
                                        <th className="border p-1">Thu</th>
                                        <th className="border p-1">Fri</th>
                                        <th className="border p-1">Sat</th>
                                        <th className="border p-1">Sun</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[0, 1, 2, 3, 4].map((week) => (
                                        <tr key={week}>
                                            {[0, 1, 2, 3, 4, 5, 6].map((day) => {
                                                const date = week * 7 + day - 1;
                                                return (
                                                    <td key={day} className={`border h-10 ${date === 15 ? 'bg-cyan-100' : ''}`}>
                                                        {date > 0 && date <= 31 ? date : ''}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Tombol Report */}
                    <div className="flex justify-end">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                            Generate Report
                        </button>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function MetricBox({
    title,
    value,
    color,
}: {
    title: string;
    value: number;
    color: 'red' | 'yellow' | 'blue' | 'green';
}) {
    const colorClasses: Record<string, string> = {
        red: 'text-red-600 border-red-400',
        yellow: 'text-yellow-600 border-yellow-400',
        blue: 'text-blue-600 border-blue-400',
        green: 'text-green-600 border-green-400',
    };

    return (
        <div className={`border-2 rounded p-4 ${colorClasses[color]} flex items-center justify-between`}>
            <div className="font-semibold">{title}</div>
            <div className="text-2xl font-bold">{value}</div>
        </div>
    );
}