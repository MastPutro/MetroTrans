import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useState, useEffect } from 'react';

interface User {
    id: number;
    name: string;
    idcard: string;
    jabatan: string;
    foto: string | null;
}

interface JadwalShift {
    id: number;
    user_id: number;
    tanggal: string;
    shift: 'pagi' | 'sore' | 'malam' | 'libur';
    jam_masuk: string | null;
    jam_keluar: string | null;
    keterangan: string | null;
}

interface Props extends PageProps {
    karyawan?: User[];
    jadwalShift?: Record<string, JadwalShift[]>;
    currentBulan?: number;
    currentTahun?: number;
    site?: string;
}

export default function JadwalShift({ 
    karyawan = [], 
    jadwalShift = {}, 
    currentBulan = new Date().getMonth() + 1, 
    currentTahun = new Date().getFullYear(),
    site = '' 
}: Props) {
    const user = usePage().props.auth.user;
    const [bulan, setBulan] = useState(currentBulan);
    const [tahun, setTahun] = useState(currentTahun);
    const [shifts, setShifts] = useState<Record<string, Record<string, string>>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [showCopyModal, setShowCopyModal] = useState(false);

    const bulanNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const shiftColors: Record<string, string> = {
        pagi: 'bg-blue-100 text-blue-800 border-blue-300',
        sore: 'bg-orange-100 text-orange-800 border-orange-300',
        malam: 'bg-purple-100 text-purple-800 border-purple-300',
        libur: 'bg-gray-100 text-gray-800 border-gray-300',
    };

    const shiftLabels: Record<string, string> = {
        pagi: 'Pagi',
        sore: 'Sore',
        malam: 'Malam',
        libur: 'Libur',
    };

    // Get number of days in selected month
    const getDaysInMonth = (month: number, year: number): number => {
        return new Date(year, month, 0).getDate();
    };

    const daysInMonth = getDaysInMonth(bulan, tahun);
    const dates = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    // Initialize shifts from existing data
    useEffect(() => {
        if (!karyawan || karyawan.length === 0) {
            setShifts({});
            return;
        }

        const initialShifts: Record<string, Record<string, string>> = {};
        
        karyawan.forEach((employee) => {
            initialShifts[employee.id] = {};
            
            const employeeShifts = jadwalShift[employee.id] || [];
            employeeShifts.forEach((shift) => {
                const date = new Date(shift.tanggal).getDate();
                initialShifts[employee.id][date] = shift.shift;
            });
        });
        
        setShifts(initialShifts);
    }, [karyawan, jadwalShift]);

    // Handle shift change
    const handleShiftChange = (userId: number, date: number, shift: string) => {
        setShifts(prev => ({
            ...prev,
            [userId]: {
                ...prev[userId],
                [date]: shift,
            }
        }));
    };

    // Handle month/year change
    const handleMonthYearChange = () => {
        router.get(route('jadwal-shift.index'), { bulan, tahun }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    // Handle save
    const handleSave = () => {
        if (isLoading) return;

        // Validasi: pastikan ada data shift
        if (!karyawan || karyawan.length === 0) {
            alert('Tidak ada karyawan untuk dijadwalkan.');
            return;
        }

        const shiftsData: any[] = [];
        let hasData = false;

        Object.keys(shifts).forEach((userId) => {
            const employee = karyawan.find(k => k.id === parseInt(userId));
            if (!employee) return;

            Object.keys(shifts[userId]).forEach((date) => {
                const shift = shifts[userId][date];
                if (!shift) return;

                hasData = true;
                const tanggal = `${tahun}-${String(bulan).padStart(2, '0')}-${String(date).padStart(2, '0')}`;

                shiftsData.push({
                    user_id: parseInt(userId),
                    idcard: employee.idcard,
                    nama: employee.name,
                    tanggal: tanggal,
                    shift: shift,
                });
            });
        });

        if (!hasData) {
            alert('Tidak ada shift yang diatur. Silakan atur shift terlebih dahulu.');
            return;
        }

        setIsLoading(true);

        router.post(route('jadwal-shift.store'), {
            bulan,
            tahun,
            shifts: shiftsData,
        }, {
            onSuccess: () => {
                alert('Jadwal shift berhasil disimpan!');
            },
            onError: (errors) => {
                console.error('Error saving shifts:', errors);
                alert('Gagal menyimpan jadwal shift.');
            },
            onFinish: () => {
                setIsLoading(false);
            },
        });
    };

    // Handle delete month
    const handleDeleteMonth = () => {
        if (!confirm(`Apakah Anda yakin ingin menghapus semua jadwal shift untuk ${bulanNames[bulan - 1]} ${tahun}?`)) {
            return;
        }

        router.delete(route('jadwal-shift.delete-month'), {
            data: { bulan, tahun },
            onSuccess: () => {
                alert('Jadwal shift berhasil dihapus!');
                setShifts({});
            },
        });
    };

    // Set shift untuk semua tanggal dalam satu baris karyawan
    const handleSetAllShift = (userId: number, shift: string) => {
        const newShifts = { ...shifts };
        newShifts[userId] = {};
        
        dates.forEach((date) => {
            newShifts[userId][date] = shift;
        });
        
        setShifts(newShifts);
    };

    

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Jadwal Shift - Site {site}
                </h2>
            }
        >
            <Head title="Jadwal Shift" />

            <div className="py-6">
                <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
                    
                    {/* Alert jika site kosong
                    {!site && (
                        <div className="mb-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                                <span className="text-sm text-yellow-800 font-medium">
                                    Akun Anda belum memiliki site. Silakan hubungi administrator untuk mengatur site Anda.
                                </span>
                            </div>
                        </div>
                    )} */}

                    {/* Header Controls */}
                    <div className="mb-6 bg-white rounded-lg shadow p-4">
                        <div className="flex flex-wrap items-center gap-4">
                            {/* Month/Year Selector */}
                            <div className="flex items-center gap-2">
                                <label className="text-sm font-medium text-gray-700">Bulan:</label>
                                <select
                                    value={bulan}
                                    onChange={(e) => setBulan(parseInt(e.target.value))}
                                    className="border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                >
                                    {bulanNames.map((name, index) => (
                                        <option key={index} value={index + 1}>
                                            {name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex items-center gap-2">
                                <label className="text-sm font-medium text-gray-700">Tahun:</label>
                                <input
                                    type="number"
                                    value={tahun}
                                    onChange={(e) => setTahun(parseInt(e.target.value))}
                                    min="2024"
                                    max="2100"
                                    className="w-24 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                            </div>

                            <button
                                onClick={handleMonthYearChange}
                                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                            >
                                Tampilkan
                            </button>

                            <div className="ml-auto flex gap-2">
                                <button
                                    onClick={handleSave}
                                    disabled={isLoading}
                                    className={`px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition ${
                                        isLoading ? 'opacity-50 cursor-not-allowed' : ''
                                    }`}
                                >
                                    {isLoading ? 'Menyimpan...' : 'Simpan Jadwal'}
                                </button>

                                <button
                                    onClick={handleDeleteMonth}
                                    className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                                >
                                    Hapus Bulan Ini
                                </button>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="mt-4 flex flex-wrap gap-3 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-blue-100 border border-blue-300 rounded"></div>
                                <span>Pagi (07:00-15:00)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-orange-100 border border-orange-300 rounded"></div>
                                <span>Sore (15:00-23:00)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-purple-100 border border-purple-300 rounded"></div>
                                <span>Malam (23:00-07:00)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-6 h-6 bg-gray-100 border border-gray-300 rounded"></div>
                                <span>Libur</span>
                            </div>
                        </div>
                    </div>

                    {/* Shift Table */}
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="sticky left-0 z-10 bg-gray-50 px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-r border-gray-200">
                                            Karyawan
                                        </th>
                                        <th className="px-2 py-3 text-center text-xs font-medium text-gray-700 uppercase">
                                            Set All
                                        </th>
                                        {dates.map((date) => (
                                            <th key={date} className="px-2 py-3 text-center text-xs font-medium text-gray-700 uppercase">
                                                {date}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {!karyawan || karyawan.length === 0 ? (
                                        <tr>
                                            <td colSpan={dates.length + 2} className="px-4 py-8 text-center text-gray-500">
                                                Tidak ada karyawan di site ini
                                            </td>
                                        </tr>
                                    ) : (
                                        karyawan.map((employee) => (
                                            <tr key={employee.id} className="hover:bg-gray-50">
                                                <td className="sticky left-0 z-10 bg-white px-4 py-3 border-r border-gray-200">
                                                    <div className="flex items-center gap-3">
                                                    
                                                        <div>
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {employee.name}
                                                            </div>
                                                            <div className="text-xs text-gray-500">
                                                                {employee.jabatan}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-2 py-3 text-center">
                                                    <select
                                                        onChange={(e) => handleSetAllShift(employee.id, e.target.value)}
                                                        className="text-xs border-gray-300 rounded focus:border-blue-500 focus:ring-blue-500"
                                                    >
                                                        <option value="">Pilih</option>
                                                        <option value="pagi">Semua Pagi</option>
                                                        <option value="sore">Semua Sore</option>
                                                        <option value="malam">Semua Malam</option>
                                                        <option value="libur">Semua Libur</option>
                                                    </select>
                                                </td>
                                                {dates.map((date) => {
                                                    const currentShift = shifts[employee.id]?.[date] || '';
                                                    return (
                                                        <td key={date} className="px-2 py-3 text-center">
                                                            <select
                                                                value={currentShift}
                                                                onChange={(e) => handleShiftChange(employee.id, date, e.target.value)}
                                                                className={`w-full text-xs border rounded px-1 py-1 ${
                                                                    currentShift ? shiftColors[currentShift] : 'border-gray-300'
                                                                }`}
                                                            >
                                                                <option value="">-</option>
                                                                <option value="pagi">Pagi</option>
                                                                <option value="sore">Sore</option>
                                                                <option value="malam">Malam</option>
                                                                <option value="libur">Libur</option>
                                                            </select>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Summary */}
                    {karyawan && karyawan.length > 0 && Object.keys(shifts).length > 0 && (
                        <div className="mt-6 bg-white rounded-lg shadow p-4">
                            <h3 className="text-lg font-semibold text-gray-800 mb-3">Ringkasan</h3>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-blue-600">
                                        {Object.values(shifts).reduce((acc, userShifts) => 
                                            acc + Object.values(userShifts || {}).filter(s => s === 'pagi').length, 0
                                        )}
                                    </div>
                                    <div className="text-sm text-gray-600">Shift Pagi</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-orange-600">
                                        {Object.values(shifts).reduce((acc, userShifts) => 
                                            acc + Object.values(userShifts || {}).filter(s => s === 'sore').length, 0
                                        )}
                                    </div>
                                    <div className="text-sm text-gray-600">Shift Sore</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-purple-600">
                                        {Object.values(shifts).reduce((acc, userShifts) => 
                                            acc + Object.values(userShifts || {}).filter(s => s === 'malam').length, 0
                                        )}
                                    </div>
                                    <div className="text-sm text-gray-600">Shift Malam</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-gray-600">
                                        {Object.values(shifts).reduce((acc, userShifts) => 
                                            acc + Object.values(userShifts || {}).filter(s => s === 'libur').length, 0
                                        )}
                                    </div>
                                    <div className="text-sm text-gray-600">Hari Libur</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}