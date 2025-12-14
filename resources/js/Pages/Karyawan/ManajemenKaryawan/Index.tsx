import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { PageProps } from '@/types';

interface User {
  id: number;
  name: string;
  email: string;
  roles: string[]; // Misalnya ['admin', 'editor']
}

interface Props extends PageProps {
  users: User[];
}

export default function Index({ auth, users }: Props) {
  return (
    <AuthenticatedLayout
    //   user={auth.user}
      header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Daftar Karyawan</h2>}
    >
      <Head title="Daftar Karyawan" />

      <div className="py-12">
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
            <div className="p-6 text-gray-900">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">#</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Nama</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Email</th>
                    <th className="px-4 py-2 text-left text-sm font-medium text-gray-500">Role</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user, index) => (
                    <tr key={user.id}>
                        <td className="px-4 py-2">{index + 1}</td>
                        <td className="px-4 py-2">{user.name}</td>
                        <td className="px-4 py-2">{user.email}</td>
                        <td className="px-4 py-2">
                            {user.roles.length > 0 ? user.roles.join(', ') : <span className="text-gray-400 italic">Tidak ada</span>}
                        </td>
                        <td className="px-4 py-2">
                        <a
                            href={route('users.edit', user.id)}
                            className="text-blue-600 hover:underline"
                        >
                            Edit
                        </a>
                        </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {users.length === 0 && (
                <p className="text-center text-gray-500 mt-4">Belum ada pengguna.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
