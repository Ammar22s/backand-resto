import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem} from '@/types';
import { usercreate } from '@/routes'; // Sering jadi sumber error: Pastikan Ziggy terkonfigurasi
import { Head, Link, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
// Pastikan semua komponen Select di bawah ini tersedia
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User',
        href: '/user',
    },
    {
        title: 'Create',
        // Menggunakan rute dari Ziggy
        href: usercreate(),
    },
];


export default function Create(){
    // Menggunakan useForm untuk manajemen state form dan Inertia submission
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        // Melakukan POST request ke rute usercreate
        post(usercreate(), {
            // Mereset field password setelah sukses
            onSuccess: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Create User" />

            <div className="flex justify-center">
                <form onSubmit={submit} className="w-full max-w-lg">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-2xl">Add User</CardTitle>
                            <CardDescription>
                                Enter user details below to create a new user.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Input Name */}
                            <div className="grid gap-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    name="name"
                                    placeholder="Full name"
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>

                            {/* Input Email */}
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email address</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    tabIndex={2}
                                    autoComplete="email"
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    name="email"
                                    placeholder="email@example.com"
                                />
                                <InputError message={errors.email} className="mt-2" />
                            </div>

                            {/* Input Password */}
                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    required
                                    tabIndex={3}
                                    autoComplete="new-password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    name="password"
                                    placeholder="Password"
                                />
                                <InputError message={errors.password} className="mt-2" />
                            </div>
                            
                            {/* Input Confirm Password */}
                            <div className="grid gap-2">
                                <Label htmlFor="password_confirmation">Confirm Password</Label>
                                <Input
                                    id="password_confirmation"
                                    type="password"
                                    required
                                    tabIndex={4}
                                    autoComplete="new-password"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData('password_confirmation', e.target.value)}
                                    name="password_confirmation"
                                    placeholder="Confirm Password"
                                />
                                <InputError message={errors.password_confirmation} className="mt-2" />
                            </div>

                            {/* Dropdown Role */}
                            <div className="grid gap-2">
                                <Label htmlFor="role">Role</Label>
                                <Select
                                    value={data.role}
                                    onValueChange={(value) => setData('role', value)}
                                >
                                    <SelectTrigger id="role" tabIndex={5}>
                                        <SelectValue placeholder="Pilih Role" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="admin">Admin</SelectItem>
                                        <SelectItem value="kitchen">Kitchen</SelectItem>
                                        <SelectItem value="kasir">Kasir</SelectItem>
                                        <SelectItem value="waiter">Waiter</SelectItem>
                                    </SelectContent>
                                </Select>
                                <InputError message={errors.role} className="mt-2" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button type="submit" className="w-full" disabled={processing}>
                                {processing ? (
                                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    'Save'
                                )}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </div>
            
        </AppLayout>
    );
}