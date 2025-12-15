import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

type UserProfileForm = {
    name: string;
    email: string;
    idcard: string;
    foto: File | null;
    site: string;
    tempat_tgl_lahir: string;
    ktp: string;
    alamat: string;
    domisili: string;
    whatsapp: string;
    bank: string;
    no_rekening: string;
    npwp: string;
    ukuran_seragam: string;
    divisi: string;
};

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}: {
    mustVerifyEmail: boolean;
    status?: string;
    className?: string;
}) {
    const user = usePage().props.auth.user;
    const [previewImage, setPreviewImage] = useState<string | null>(user.foto || null);

    const { data, setData, post, errors, processing, recentlySuccessful, reset } =
        useForm<UserProfileForm>({
            name: user.name || '',
            email: user.email || '',
            idcard: user.idcard || '',
            foto: null,
            site: user.site || '',
            tempat_tgl_lahir: user.tempat_tgl_lahir || '',
            ktp: user.ktp || '',
            alamat: user.alamat || '',
            domisili: user.domisili || '',
            whatsapp: user.whatsapp || '',
            bank: user.bank || '',
            no_rekening: user.no_rekening || '',
            npwp: user.npwp || '',
            ukuran_seragam: user.ukuran_seragam || '',
            divisi: user.divisi || '',
        });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setData('foto', file);
            const reader = new FileReader();
            reader.onload = () => {
                setPreviewImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        // Gunakan post dengan _method: 'PATCH' untuk file upload
        post(route('profile.update'), {
            preserveScroll: true,
            onSuccess: () => {
                reset('foto');
                // Update preview image dari user data yang baru
                if (user.foto) {
                    setPreviewImage(user.foto);
                }
            },
            onError: (errors) => {
                console.error('Update errors:', errors);
            },
            forceFormData: true, // Penting untuk upload file
        });
    };

    return (
        <section className={className}>
            <header>
                <h2 className="text-lg font-medium text-gray-900">
                    Profile Information
                </h2>

                <p className="mt-1 text-sm text-gray-600">
                    Update your account's profile information.
                </p>
            </header>

            <form onSubmit={submit} className="mt-6 space-y-6">
                {/* Hidden input for _method */}
                <input type="hidden" name="_method" value="PATCH" />

                {/* Profile Photo */}
                <div>
                    <InputLabel htmlFor="foto" value="Profile Photo" />

                    <div className="mt-2 flex items-center gap-4">
                        {previewImage ? (
                            <img
                                src={previewImage}
                                alt="Profile"
                                className="h-20 w-20 rounded-full object-cover border-2 border-gray-200"
                            />
                        ) : (
                            <div className="h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center border-2 border-gray-300">
                                <span className="text-gray-500 text-xs">No photo</span>
                            </div>
                        )}

                        <label
                            htmlFor="foto"
                            className="cursor-pointer rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium leading-4 text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
                        >
                            Change Photo
                            <input
                                id="foto"
                                type="file"
                                className="sr-only"
                                onChange={handleImageChange}
                                accept="image/jpeg,image/png,image/jpg,image/gif"
                            />
                        </label>
                    </div>

                    <p className="mt-1 text-xs text-gray-500">
                        JPG, PNG, GIF up to 2MB
                    </p>

                    <InputError className="mt-2" message={errors.foto} />
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <InputLabel htmlFor="name" value="Full Name" />
                        <TextInput
                            id="name"
                            className="mt-1 block w-full"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            required
                            autoComplete="name"
                        />
                        <InputError className="mt-2" message={errors.name} />
                    </div>

                    <div>
                        <InputLabel htmlFor="email" value="Email" />
                        <TextInput
                            id="email"
                            type="email"
                            className="mt-1 block w-full"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            required
                            autoComplete="email"
                        />
                        <InputError className="mt-2" message={errors.email} />
                    </div>

                    <div>
                        <InputLabel htmlFor="idcard" value="ID Card" />
                        <TextInput
                            id="idcard"
                            className="mt-1 block w-full"
                            value={data.idcard}
                            onChange={(e) => setData('idcard', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.idcard} />
                    </div>

                    <div>
                        <InputLabel htmlFor="site" value="Site/Location" />
                        <TextInput
                            id="site"
                            className="mt-1 block w-full"
                            value={data.site}
                            onChange={(e) => setData('site', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.site} />
                    </div>
                </div>

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <InputLabel htmlFor="tempat_tgl_lahir" value="Place & Date of Birth" />
                        <TextInput
                            id="tempat_tgl_lahir"
                            className="mt-1 block w-full"
                            value={data.tempat_tgl_lahir}
                            onChange={(e) => setData('tempat_tgl_lahir', e.target.value)}
                            placeholder="Jakarta, 01 Januari 1990"
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.tempat_tgl_lahir} />
                    </div>

                    <div>
                        <InputLabel htmlFor="ktp" value="KTP Number" />
                        <TextInput
                            id="ktp"
                            className="mt-1 block w-full"
                            value={data.ktp}
                            onChange={(e) => setData('ktp', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.ktp} />
                    </div>

                    <div>
                        <InputLabel htmlFor="alamat" value="Address" />
                        <TextInput
                            id="alamat"
                            className="mt-1 block w-full"
                            value={data.alamat}
                            onChange={(e) => setData('alamat', e.target.value)}
                            autoComplete="street-address"
                        />
                        <InputError className="mt-2" message={errors.alamat} />
                    </div>

                    <div>
                        <InputLabel htmlFor="domisili" value="Domicile" />
                        <TextInput
                            id="domisili"
                            className="mt-1 block w-full"
                            value={data.domisili}
                            onChange={(e) => setData('domisili', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.domisili} />
                    </div>
                </div>

                {/* Contact & Financial Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <InputLabel htmlFor="whatsapp" value="WhatsApp Number" />
                        <TextInput
                            id="whatsapp"
                            className="mt-1 block w-full"
                            value={data.whatsapp}
                            onChange={(e) => setData('whatsapp', e.target.value)}
                            placeholder="08xxxxxxxxxx"
                            autoComplete="tel"
                        />
                        <InputError className="mt-2" message={errors.whatsapp} />
                    </div>

                    <div>
                        <InputLabel htmlFor="bank" value="Bank Name" />
                        <TextInput
                            id="bank"
                            className="mt-1 block w-full"
                            value={data.bank}
                            onChange={(e) => setData('bank', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.bank} />
                    </div>

                    <div>
                        <InputLabel htmlFor="no_rekening" value="Account Number" />
                        <TextInput
                            id="no_rekening"
                            className="mt-1 block w-full"
                            value={data.no_rekening}
                            onChange={(e) => setData('no_rekening', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.no_rekening} />
                    </div>

                    <div>
                        <InputLabel htmlFor="npwp" value="NPWP" />
                        <TextInput
                            id="npwp"
                            className="mt-1 block w-full"
                            value={data.npwp}
                            onChange={(e) => setData('npwp', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.npwp} />
                    </div>
                </div>

                {/* Additional Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <InputLabel htmlFor="ukuran_seragam" value="Uniform Size" />
                        <TextInput
                            id="ukuran_seragam"
                            className="mt-1 block w-full"
                            value={data.ukuran_seragam}
                            onChange={(e) => setData('ukuran_seragam', e.target.value)}
                            placeholder="S, M, L, XL, XXL"
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.ukuran_seragam} />
                    </div>

                    <div>
                        <InputLabel htmlFor="divisi" value="Division" />
                        <TextInput
                            id="divisi"
                            className="mt-1 block w-full"
                            value={data.divisi}
                            onChange={(e) => setData('divisi', e.target.value)}
                            autoComplete="off"
                        />
                        <InputError className="mt-2" message={errors.divisi} />
                    </div>
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <p className="mt-2 text-sm text-gray-800">
                            Your email address is unverified.
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="ml-1 rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Click here to re-send the verification email.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-2 text-sm font-medium text-green-600">
                                A new verification link has been sent to your
                                email address.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <PrimaryButton disabled={processing}>
                        {processing ? 'Saving...' : 'Save Changes'}
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-green-600">Saved successfully!</p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}