<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'auth' => [
                'user' => fn () => $request->user()
                    ? $request->user()->only([
                        'id', 
                        'name', 
                        'email', 
                        'idcard', 
                        'site', 
                        'status_data', 
                        'status_user', 
                        'tempat_tgl_lahir', 
                        'ktp', 
                        'alamat', 
                        'domisili', 
                        'whatsapp', 
                        'bank', 
                        'no_rekening', 
                        'npwp', 
                        'ukuran_seragam', 
                        'divisi', 
                        'jabatan'
                    ]) + [
                        'foto' => $request->user()->foto 
                            ? Storage::url('profile-photos/' . $request->user()->foto)
                            : null,
                        'roles' => $request->user()->getRoleNames(),
                        'permissions' => $request->user()->getAllPermissions()->pluck('name'),
                    ]
                    : null,
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'status' => fn () => $request->session()->get('status'),
            ],
        ]);
    }
}