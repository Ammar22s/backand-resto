import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, User} from '@/types';
// Pastikan userdestroy, useredit, dan usercreate terdefinisi di '@/routes' (misalnya, menggunakan Ziggy)
import { userdestroy, useredit, usercreate } from '@/routes';
// Pastikan AlertTitle tersedia di komponen UI Anda
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Head, Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User',
        href: '/user',
    },
];

interface IndexProps {
    users: User[];
}

export default function Index({ users }: IndexProps) {
    // Mengambil pesan flash dari props Inertia
    const { flash } = usePage<{ flash?: { success?: string; error?: string } }>().props;
    const flashMessage = flash?.success || flash?.error;
    
    // State untuk mengontrol tampilan alert
    const [showAlert, setShowAlert] = useState(flashMessage ? true : false);
    
    // Efek untuk menyembunyikan alert setelah 5 detik
    useEffect(() => {
        if (flashMessage) {
            const timer = setTimeout(() => setShowAlert(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [flashMessage]);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User" />

            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-semibold">User</h1>
                <Link
                    href={usercreate()}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                >
                    Create
                </Link>
            </div>

            {/* Bagian Alert untuk pesan Success atau Error */}
            {showAlert && flashMessage && (
                <Alert
                    className={
                        flash.success 
                            ? 'bg-green-100 border-green-400 text-green-700 mb-4' 
                            : 'bg-red-100 border-red-400 text-red-700 mb-4'
                    }
                >
                    <AlertTitle>{flash.success ? 'Success!' : 'Error!'}</AlertTitle>
                    <AlertDescription>{flashMessage}</AlertDescription>
                </Alert>
            )}

            {/* Struktur Tabel */}
            <div className="overflow-x-auto shadow-md sm:rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead>
                        <tr>
                            <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                            <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                            <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.role}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    
                                    {/* Link Edit */}
                                    <Link
                                        href={useredit(user.id)}
                                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                                    >
                                        Edit
                                    </Link>
                                    
                                    {/* Link Delete (menggunakan method="delete") */}
                                    <Link
                                        as="button"
                                        method="delete"
                                        onClick={(e) => {
                                            if (!confirm('Apakah anda yakin akan menghapus user ini?')) {
                                                e.preventDefault();
                                            }
                                        }}
                                        href={userdestroy(user.id)}
                                        className="text-red-600 hover:text-red-900"
                                    >
                                        Delete
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}