import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { PageProps } from '@/types';
import { Head, usePage, router } from '@inertiajs/react';
import { useState, useMemo } from 'react';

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

interface JadwalShiftItem {
    id: number;
    site: string;
    user_id: number;
    idcard: string;
    nama: string;
    tanggal: string;
    shift: 'pagi' | 'sore' | 'malam' | 'libur';
    jam_masuk: string | null;
    jam_keluar: string | null;
    keterangan: string | null;
    user?: {
        id: number;
        name: string;
        foto: string | null;
        jabatan: string;
        whatsapp: string;
    };
}

interface Props extends PageProps {
    absensi: Absen[];
    jadwalShift: Record<string, JadwalShiftItem[]>;
    currentMonth: number;
    currentYear: number;
}

export default function Dashboard({ absensi = [], jadwalShift = {}, currentMonth, currentYear }: Props) {
    const user = usePage().props.auth.user;
    const [isProcessing, setIsProcessing] = useState(false);
    
    // State untuk kalender
    const [selectedMonth, setSelectedMonth] = useState(currentMonth);
    const [selectedYear, setSelectedYear] = useState(currentYear);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    // Cari data absen user yang sedang login
    const userAbsenData = absensi.find((item) => item.nama === user.name);

    // Filter hanya data yang statusnya 'aktif' untuk ditampilkan di Person In Charge
    const activeAbsensi = absensi.filter((item) => item.status === 'aktif' && item.site === user.site);

    // Tentukan tab default (tab pertama dari yang sudah absen dan aktif)
    const defaultTab = activeAbsensi.length > 0 ? activeAbsensi[0].idcard : 'default-tab';
    const [activeTab, setActiveTab] = useState(defaultTab);

    const baseTabClass = 'py-2 px-4 text-sm font-medium text-center border-b-2 cursor-pointer transition-colors duration-200';
    const activeTabClass = 'border-blue-500 text-blue-600';
    const inactiveTabClass = 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300';

    // Generate kalender
    const calendarDays = useMemo(() => {
        const firstDay = new Date(selectedYear, selectedMonth - 1, 1);
        const lastDay = new Date(selectedYear, selectedMonth, 0);
        const daysInMonth = lastDay.getDate();
        const startDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1; // Monday = 0

        const days: (number | null)[] = [];
        
        // Tambahkan padding untuk hari sebelum tanggal 1
        for (let i = 0; i < startDayOfWeek; i++) {
            days.push(null);
        }
        
        // Tambahkan tanggal
        for (let i = 1; i <= daysInMonth; i++) {
            days.push(i);
        }

        return days;
    }, [selectedMonth, selectedYear]);

    // Format nama bulan
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const currentMonthName = `${monthNames[selectedMonth - 1]} ${selectedYear}`;

    // Navigasi bulan
    const handlePrevMonth = () => {
        if (selectedMonth === 1) {
            setSelectedMonth(12);
            setSelectedYear(selectedYear - 1);
        } else {
            setSelectedMonth(selectedMonth - 1);
        }
        setSelectedDate(null);
    };

    const handleNextMonth = () => {
        if (selectedMonth === 12) {
            setSelectedMonth(1);
            setSelectedYear(selectedYear + 1);
        } else {
            setSelectedMonth(selectedMonth + 1);
        }
        setSelectedDate(null);
    };

    const handleToday = () => {
        const today = new Date();
        setSelectedMonth(today.getMonth() + 1);
        setSelectedYear(today.getFullYear());
        setSelectedDate(today.toISOString().split('T')[0]);
    };

    // Handle klik tanggal
    const handleDateClick = (day: number) => {
        const dateStr = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        setSelectedDate(dateStr);
    };

    // Get shift untuk tanggal tertentu
    const getShiftsForDate = (dateStr: string): JadwalShiftItem[] => {
        return jadwalShift[dateStr] || [];
    };

    // Get shift color
    const getShiftColor = (shift: string): string => {
        const colors = {
            pagi: 'bg-yellow-200',
            sore: 'bg-orange-200',
            malam: 'bg-blue-200',
            libur: 'bg-gray-200',
        };
        return colors[shift as keyof typeof colors] || 'bg-gray-100';
    };

    // Check if date has shifts
    const hasShifts = (day: number): boolean => {
        const dateStr = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        return (jadwalShift[dateStr] || []).length > 0;
    };

    // Check if date is today
    const isToday = (day: number): boolean => {
        const today = new Date();
        return (
            day === today.getDate() &&
            selectedMonth === today.getMonth() + 1 &&
            selectedYear === today.getFullYear()
        );
    };

    const getPhotoUrl = (fotoPath: string | null | undefined): string => {
        if (!fotoPath) return 'https://via.placeholder.com/120x160?text=No+Photo';
        if (fotoPath.startsWith('http://') || fotoPath.startsWith('https://')) return fotoPath;
        if (fotoPath.startsWith('/storage/')) return fotoPath;
        return `/storage/profile-photos/${fotoPath}`;
    };

    const formatDateTime = (dateTimeString: string | null): string => {
        if (!dateTimeString) return 'Belum Check In';
        try {
            const date = new Date(dateTimeString);
            if (isNaN(date.getTime())) return 'Format waktu tidak valid';
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        } catch (error) {
            return 'Error format waktu';
        }
    };

    const getCurrentLocation = (): Promise<{ latitude: number; longitude: number }> => {
        return new Promise((resolve, reject) => {
            if (!navigator.geolocation) {
                reject(new Error('Geolocation tidak didukung oleh browser Anda'));
                return;
            }
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                    });
                },
                (error) => {
                    let errorMessage = 'Tidak dapat mengambil lokasi';
                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            errorMessage = 'Izin akses lokasi ditolak. Mohon aktifkan izin lokasi di browser Anda.';
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMessage = 'Informasi lokasi tidak tersedia';
                            break;
                        case error.TIMEOUT:
                            errorMessage = 'Waktu permintaan lokasi habis';
                            break;
                    }
                    reject(new Error(errorMessage));
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
            );
        });
    };

    const handleCheckIn = async () => {
        if (isProcessing) return;
        try {
            setIsProcessing(true);
            const location = await getCurrentLocation();
            const isUpdate = userAbsenData && userAbsenData.status === 'nonaktif';
            const checkInData = {
                site: user.site,
                idcard: user.idcard,
                nama: user.name,
                telepon: user.whatsapp,
                jabatan: user.jabatan,
                latitude: location.latitude.toString(),
                longitude: location.longitude.toString(),
                status: 'aktif',
                is_update: isUpdate,
            };
            router.post('/absensi/check-in', checkInData, {
                onSuccess: () => alert('Check In berhasil!'),
                onError: (errors) => {
                    console.error('Error Check In:', errors);
                    alert('Gagal melakukan Check In. Silakan coba lagi.');
                },
                onFinish: () => setIsProcessing(false),
            });
        } catch (error) {
            setIsProcessing(false);
            if (error instanceof Error) {
                alert(error.message);
            } else {
                alert('Terjadi kesalahan saat Check In');
            }
        }
    };

    const handleCheckOut = async () => {
        if (isProcessing || !userAbsenData) return;
        try {
            setIsProcessing(true);
            const checkOutData = {
                idcard: user.idcard,
                nama: user.name,
                telepon: user.whatsapp,
                jabatan: user.jabatan,
                status: 'nonaktif',
            };
            router.post('/absensi/check-out', checkOutData, {
                onSuccess: () => alert('Check Out berhasil!'),
                onError: (errors) => {
                    console.error('Error Check Out:', errors);
                    alert('Gagal melakukan Check Out. Silakan coba lagi.');
                },
                onFinish: () => setIsProcessing(false),
            });
        } catch (error) {
            setIsProcessing(false);
            alert('Terjadi kesalahan saat Check Out');
        }
    };

    const renderUserCheckButton = () => {
        if (!userAbsenData) {
            return (
                <button
                    onClick={handleCheckIn}
                    disabled={isProcessing}
                    className={`bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isProcessing ? 'Memproses...' : 'Check In'}
                </button>
            );
        }
        if (userAbsenData.status === 'nonaktif') {
            return (
                <button
                    onClick={handleCheckIn}
                    disabled={isProcessing}
                    className={`bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isProcessing ? 'Memproses...' : 'Check In'}
                </button>
            );
        }
        if (userAbsenData.status === 'aktif' && userAbsenData.waktu_masuk) {
            const checkInTime = new Date(userAbsenData.waktu_masuk).getTime();
            const currentTime = new Date().getTime();
            const differenceInHours = (currentTime - checkInTime) / (1000 * 60 * 60);
            if (differenceInHours > 6) {
                return (
                    <button
                        onClick={handleCheckOut}
                        disabled={isProcessing}
                        className={`bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {isProcessing ? 'Memproses...' : 'Check Out'}
                    </button>
                );
            }
        }
        return null;
    };

    const shiftsForSelectedDate = selectedDate ? getShiftsForDate(selectedDate) : [];

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Dashboard Site {user.site}
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-4">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <MetricBox title="TROUBLETICKET" value={0} color="red" />
                        <MetricBox title="MAINTENANCE REQUESTS" value={3} color="yellow" />
                        <MetricBox title="PERPINDAHAN ASSET" value={1} color="blue" />
                        <MetricBox title="KOMPLAIN PEMIRSA" value={0} color="green" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-white rounded shadow p-4 space-y-4">
                            <h3 className="text-lg font-semibold text-gray-700">Person In Charge</h3>
                            {activeAbsensi.length > 0 ? (
                                <>
                                    <div className="border-b border-gray-200">
                                        <nav className="-mb-px flex space-x-6 overflow-x-auto" aria-label="Tabs">
                                            {activeAbsensi.map((item) => (
                                                <button
                                                    key={item.idcard}
                                                    onClick={() => setActiveTab(item.idcard)}
                                                    className={`${baseTabClass} ${activeTab === item.idcard ? activeTabClass : inactiveTabClass} whitespace-nowrap`}
                                                >
                                                    {item.nama}
                                                </button>
                                            ))}
                                        </nav>
                                    </div>
                                    <div className="mt-4">
                                        {activeAbsensi.map(
                                            (item) =>
                                                activeTab === item.idcard && (
                                                    <div key={item.idcard} className="flex flex-col items-center space-y-4">
                                                        <div className="relative w-28 h-36">
                                                            <img
                                                                src={getPhotoUrl(item.foto)}
                                                                alt={item.nama}
                                                                className="rounded shadow w-full h-full object-cover"
                                                                onError={(e) => {
                                                                    const target = e.target as HTMLImageElement;
                                                                    target.src = 'https://via.placeholder.com/120x160?text=No+Photo';
                                                                }}
                                                            />
                                                        </div>
                                                        <div className="w-full">
                                                            <label className="text-sm font-medium text-gray-600">Nama</label>
                                                            <input value={item.nama} disabled className="w-full bg-gray-100 border-gray-300 rounded mt-1 p-2" />
                                                        </div>
                                                        <div className="w-full">
                                                            <label className="text-sm font-medium text-gray-600">Telepon</label>
                                                            <input value={item.telepon} disabled className="w-full bg-gray-100 border-gray-300 rounded mt-1 p-2" />
                                                        </div>
                                                        <div className="w-full">
                                                            <label className="text-sm font-medium text-gray-600">Jabatan</label>
                                                            <input value={item.jabatan} disabled className="w-full bg-gray-100 border-gray-300 rounded mt-1 p-2" />
                                                        </div>
                                                        <div className="w-full">
                                                            <label className="text-sm font-medium text-gray-600">Check In</label>
                                                            <input value={formatDateTime(item.waktu_masuk)} disabled className="w-full bg-gray-100 border-gray-300 rounded mt-1 p-2" />
                                                        </div>
                                                    </div>
                                                )
                                        )}
                                    </div>
                                </>
                            ) : (
                                <p className="text-gray-500 text-center py-4">Belum ada yang sedang bekerja saat ini</p>
                            )}
                            <div className="flex justify-end w-full mt-6 pt-4 border-t border-gray-200">{renderUserCheckButton()}</div>
                        </div>

                        <div className="bg-white rounded shadow p-4">
                            <h3 className="text-lg font-semibold text-gray-700 mb-4">Schedule Activity</h3>
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-medium text-gray-700">{currentMonthName}</span>
                                <div className="space-x-2">
                                    <button onClick={handlePrevMonth} className="rounded border px-2 py-1 hover:bg-gray-100">
                                        ◀
                                    </button>
                                    <button onClick={handleToday} className="rounded border px-2 py-1 hover:bg-gray-100">
                                        Today
                                    </button>
                                    <button onClick={handleNextMonth} className="rounded border px-2 py-1 hover:bg-gray-100">
                                        ▶
                                    </button>
                                </div>
                            </div>
                            <table className="w-full table-fixed text-center border">
                                <thead>
                                    <tr className="bg-gray-100">
                                        <th className="border p-1 text-xs">Mon</th>
                                        <th className="border p-1 text-xs">Tue</th>
                                        <th className="border p-1 text-xs">Wed</th>
                                        <th className="border p-1 text-xs">Thu</th>
                                        <th className="border p-1 text-xs">Fri</th>
                                        <th className="border p-1 text-xs">Sat</th>
                                        <th className="border p-1 text-xs">Sun</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Array.from({ length: Math.ceil(calendarDays.length / 7) }, (_, weekIndex) => (
                                        <tr key={weekIndex}>
                                            {calendarDays.slice(weekIndex * 7, (weekIndex + 1) * 7).map((day, dayIndex) => {
                                                if (day === null) {
                                                    return <td key={dayIndex} className="border h-10"></td>;
                                                }
                                                const dateStr = `${selectedYear}-${String(selectedMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                                                const isSelected = selectedDate === dateStr;
                                                const hasTodayClass = isToday(day);
                                                const hasShiftClass = hasShifts(day);
                                                return (
                                                    <td
                                                        key={dayIndex}
                                                        onClick={() => handleDateClick(day)}
                                                        className={`border h-10 cursor-pointer text-sm ${
                                                            isSelected ? 'bg-blue-200 font-bold' : hasTodayClass ? 'bg-cyan-100 font-semibold' : hasShiftClass ? 'bg-green-50' : ''
                                                        } hover:bg-blue-100`}
                                                    >
                                                        {day}
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            {selectedDate && (
                                <div className="mt-4 border-t pt-4">
                                    <h4 className="font-semibold text-gray-700 mb-2">
                                        Shift pada {new Date(selectedDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                                    </h4>
                                    {shiftsForSelectedDate.length > 0 ? (
                                        <div className="space-y-2 max-h-48 overflow-y-auto">
                                            {shiftsForSelectedDate.map((shift) => (
                                                <div key={shift.id} className={`p-2 rounded ${getShiftColor(shift.shift)} flex items-center justify-between`}>
                                                    <div className="flex items-center space-x-2">
                                                        <div className="text-left">
                                                            <div className="text-sm font-medium">{shift.nama}</div>
                                                            <div className="text-xs text-gray-600">{shift.user?.jabatan || shift.shift}</div>
                                                        </div>
                                                    </div>
                                                    <div className="text-xs font-semibold uppercase">{shift.shift}</div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-gray-500 text-sm">Tidak ada jadwal shift</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Generate Report</button>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

function MetricBox({ title, value, color }: { title: string; value: number; color: 'red' | 'yellow' | 'blue' | 'green' }) {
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