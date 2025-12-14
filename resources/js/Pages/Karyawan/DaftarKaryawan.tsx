import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

interface Employee {
    photo: string;
    position: string;
    name: string;
    id: string;
    phone: string;
    updated: string;
}

const employees: Employee[] = [
    {
        photo: '/storage/foto-1.jpg',
        position: 'Operator Operasional',
        name: 'Cucuk Rudyansyah Agam',
        id: 'A180608',
        phone: '0822170077',
        updated: '4 years ago',
    },
    {
        photo: '/storage/foto-2.jpg',
        position: 'Sub. Koordinator Wilayah Operasional',
        name: 'Lukmana Agung Setiawan',
        id: 'A180607',
        phone: '081310778822',
        updated: '6 years ago',
    },
    {
        photo: '/storage/foto-3.jpg',
        position: 'Operator Operasional',
        name: 'Dampri Dwi Prayoga',
        id: 'A120198',
        phone: '081259850076',
        updated: '4 years ago',
    },
];

export default function DaftarKaryawan() {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Daftar Karyawan <span className="font-normal text-gray-600">Site Surabaya</span>
                </h2>
            }
        >
            <Head title="Daftar Karyawan" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">

                    {employees.map((employee, index) => (
                        <div key={index} className="rounded-lg border border-teal-400 bg-white shadow-md p-4">
                            <h3 className="mb-2 text-lg font-semibold">{employee.position}</h3>
                            <div className="flex flex-col md:flex-row md:items-start md:space-x-4">

                                <img
                                    src={employee.photo}
                                    alt="Foto Karyawan"
                                    className="h-32 w-24 rounded-md object-cover"
                                />

                                <div className="mt-4 md:mt-0 flex-1 space-y-2 text-sm">

                                    <div className="flex items-center">
                                        <span className="mr-2">👤 Nama Lengkap</span>
                                        <input
                                            value={employee.name}
                                            readOnly
                                            className="w-full rounded border-gray-300 bg-gray-100"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <span className="mr-2">🆔 ID Karyawan</span>
                                        <input
                                            value={employee.id}
                                            readOnly
                                            className="w-full rounded border-gray-300 bg-gray-100"
                                        />
                                    </div>

                                    <div className="flex items-center">
                                        <span className="mr-2">📞 Nomer Telpon</span>
                                        <input
                                            value={employee.phone}
                                            readOnly
                                            className="w-full rounded border-gray-300 bg-gray-100"
                                        />
                                    </div>

                                    <p className="text-xs text-gray-500">
                                        Last updated {employee.updated}
                                    </p>

                                </div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
