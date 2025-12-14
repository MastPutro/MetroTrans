import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function JadwalShift() {
    const daysInMonth = 31;

    const renderDateHeaders = () => {
        return Array.from({ length: daysInMonth }, (_, index) => (
            <th key={index} className="border p-1 w-16 text-sm">
                {String(index + 1).padStart(2, '0')}
            </th>
        ));
    };

    const renderDayHeaders = () => {
        const weekdays = ['Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu', 'Minggu', 'Senin'];
        return Array.from({ length: daysInMonth }, (_, index) => (
            <th key={index} className="border p-1 w-16 text-xs">
                {weekdays[index % 7]}
            </th>
        ));
    };

    const renderShiftInputs = () => {
        return Array.from({ length: daysInMonth }, (_, index) => (
            <td key={index} className="border p-1">
                <select className="w-full rounded border-gray-300 text-sm">
                    <option value="">--</option>
                    <option value="N">N</option>
                    <option value="X">X</option>
                    <option value="C">C</option>
                    <option value="L">L</option>
                </select>
            </td>
        ));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Jadwal Shift Bulan Juli 2025 <span className="font-normal text-gray-600">Site Surabaya</span>
                </h2>
            }
        >
            <Head title="Jadwal Shift" />

            <div className="py-4">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">

                    <div className="mb-4 flex items-center space-x-2">
                        <input
                            type="text"
                            value="July 2025"
                            readOnly
                            className="rounded border-gray-300"
                        />
                        <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
                            📅
                        </button>

                        <button className="ml-auto flex items-center rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white hover:bg-blue-700">
                            ✏️ Pengaturan Jadwal
                        </button>
                    </div>

                    <div className="overflow-x-auto rounded bg-white shadow">
                        <table className="min-w-full table-auto border text-center text-sm">
                            <thead className="bg-gray-100 text-xs">
                                <tr>
                                    <th className="border p-1">Tanggal</th>
                                    {renderDateHeaders()}
                                </tr>
                                <tr>
                                    <th className="border p-1">Nama</th>
                                    {renderDayHeaders()}
                                </tr>
                            </thead>
                            <tbody>
                                {/* Row 1 */}
                                <tr>
                                    <td className="border p-1 text-sm font-medium">Vemas R</td>
                                    {renderShiftInputs()}
                                </tr>

                                {/* Row 2 */}
                                <tr>
                                    <td className="border p-1 text-sm font-medium">Karyawan 2</td>
                                    {renderShiftInputs()}
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Keterangan */}
                    <div className="mt-6 text-sm">
                        <p className="mb-1 font-medium">Keterangan</p>
                        <p>[ <b>N</b> ] Non Shift</p>
                        <p>[ <b>X</b> ] Libur</p>
                        <p>[ <b>C</b> ] Cuti</p>
                        <p>[ <b>L</b> ] Lembur</p>
                    </div>

                    <p className="mt-8 text-center text-xs text-gray-400">
                        Copyright © Metro Transmisi Indonesia 2024
                    </p>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}