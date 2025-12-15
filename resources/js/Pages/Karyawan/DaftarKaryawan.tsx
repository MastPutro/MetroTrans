import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';

interface Employee {
    id: number;
    foto: string | null;
    jabatan: string;
    name: string;
    idcard: string;
    whatsapp: string;
    updated_at: string;
}

interface DaftarKaryawanProps extends PageProps {
    employees?: Employee[];
}

export default function DaftarKaryawan({ auth, employees = [] }: DaftarKaryawanProps) {

    const getPhotoUrl = (fotoPath: string | null | undefined): string => {
        if (!fotoPath) {
            return 'https://via.placeholder.com/120x160?text=No+Photo';
        }

        // Jika sudah berupa URL lengkap (dimulai dengan http:// atau https://), return langsung
        if (fotoPath.startsWith('http://') || fotoPath.startsWith('https://')) {
            return fotoPath;
        }

        // Jika dimulai dengan /storage, return langsung (sudah diproses di backend)
        if (fotoPath.startsWith('/storage/')) {
            return fotoPath;
        }

        // Jika hanya nama file, tambahkan path lengkap
        return `/storage/profile-photos/${fotoPath}`;
    };

    // Format tanggal updated_at
    const formatUpdatedDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            const now = new Date();
            const diffTime = Math.abs(now.getTime() - date.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays < 30) {
                return `${diffDays} days ago`;
            } else if (diffDays < 365) {
                const months = Math.floor(diffDays / 30);
                return `${months} ${months === 1 ? 'month' : 'months'} ago`;
            } else {
                const years = Math.floor(diffDays / 365);
                return `${years} ${years === 1 ? 'year' : 'years'} ago`;
            }
        } catch (error) {
            return 'Unknown';
        }
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    Daftar Karyawan <span className="font-normal text-gray-600">Site {auth.user?.site || '-'}</span>
                </h2>
            }
        >
            <Head title="Daftar Karyawan" />

            <div className="py-6">
                <div className="mx-auto max-w-7xl space-y-6 sm:px-6 lg:px-8">

                    {!employees || employees.length === 0 ? (
                        <div className="rounded-lg border border-gray-300 bg-white shadow-md p-8 text-center">
                            <p className="text-gray-500">Tidak ada karyawan di site ini.</p>
                        </div>
                    ) : (
                        employees.map((employee) => (
                            <div key={employee.id} className="rounded-lg border border-teal-400 bg-white shadow-md p-4">
                                <h3 className="mb-2 text-lg font-semibold">{employee.jabatan || 'Tidak ada jabatan'}</h3>
                                <div className="flex flex-col md:flex-row md:items-start md:space-x-4">

                                    <div className="relative w-28 h-36">
                                        <img 
                                            src={getPhotoUrl(employee.foto)} 
                                            alt={employee.name}
                                            className="rounded shadow w-full h-full object-cover"
                                            onError={(e) => {
                                                const target = e.target as HTMLImageElement;
                                                target.src = 'https://via.placeholder.com/120x160?text=No+Photo';
                                            }}
                                        />
                                    </div>

                                    <div className="mt-4 md:mt-0 flex-1 space-y-2 text-sm">

                                        <div className="flex items-center">
                                            <span className="mr-2">👤 Nama Lengkap</span>
                                            <input
                                                value={employee.name || '-'}
                                                readOnly
                                                className="w-full rounded border-gray-300 bg-gray-100"
                                            />
                                        </div>

                                        <div className="flex items-center">
                                            <span className="mr-2">🆔 ID Karyawan</span>
                                            <input
                                                value={employee.idcard || '-'}
                                                readOnly
                                                className="w-full rounded border-gray-300 bg-gray-100"
                                            />
                                        </div>

                                        <div className="flex items-center">
                                            <span className="mr-2">📞 Nomer Telpon</span>
                                            <input
                                                value={employee.whatsapp || '-'}
                                                readOnly
                                                className="w-full rounded border-gray-300 bg-gray-100"
                                            />
                                        </div>

                                        <p className="text-xs text-gray-500">
                                            Last updated {formatUpdatedDate(employee.updated_at)}
                                        </p>

                                    </div>
                                </div>
                            </div>
                        ))
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}