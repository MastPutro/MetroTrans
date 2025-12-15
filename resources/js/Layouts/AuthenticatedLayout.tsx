import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import Dropup from '@/Components/Dropup';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { Icon } from 'lucide-react';
import { PropsWithChildren, ReactNode, useState } from 'react';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);
    const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>({});

    const isAdmin = user.roles.includes('admin');
    
    const toggleMenu = (menu: string) => {
        setExpandedMenus(prev => ({
            ...prev,
            [menu]: !prev[menu]
        }));
    };

    // Sample multi-level menu data
    const menuItems = [
        {
            name: 'Dashboard',
            href: route('dashboard'),
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
            ),
            active: route().current('dashboard'),
        },
        {
            name: 'Karyawan',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            ),
            submenus: [
                {
                    name: 'Absensi',
                    href: route('karyawan.absensi'),
                    active: route().current('karyawan.absensi'),
                },
                {
                    name: 'Daftar Karyawan',
                    href: route('daftar-karyawan'),
                    active: route().current('daftar-karyawan'),
                },
                {
                    name: 'Grafik KPI',
                    href: route('karyawan.grafik-kpi'),
                    active: route().current('karyawan.grafik-kpi'),
                },
                {
                    name: 'Jadwal Shift',
                    href: route('jadwal-shift.index'),
                    active: route().current('jadwal-shift.index'),
                },
                {
                    name: 'Log Aktifitas',
                    href: route('karyawan.log-aktifitas'),
                    active: route().current('karyawan.log-aktifitas'),
                },
            ],
        },
        {
            name: 'Grafik Metering',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
            submenus: [
                {
                    name: 'Pemancar Digital',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Pemancar Backup',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'UPS',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Genset',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                }
            ],
        },
        {
            name: 'Monitor Content',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            ),
            href: route('dashboard'),
            active: route().current('dashboard'),
        },
        {
            name: 'Data Teknis',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
            ),
            submenus: [
                {
                    name: 'Lokasi',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Izin Siaran Radio (ISR)',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Pemancar (TX)',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Antena & Tower',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Kondisi Site',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Input Pemancar',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Air Conditioner',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'UPS',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'PLN & AVR',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Genset',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Grounding',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                }
            ],
        },
        {
            name: 'Data Asset',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            submenus: [
                {
                    name: 'List Asset',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Asset Keluar / Masuk',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
            ],
        },
        {
            name: 'Digital Library',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                </svg>
            ),
            submenus: [
                {
                    name: 'SOP Transmisi',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Panduan Website',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'Trouble & Config',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
                {
                    name: 'manual Book',
                    href: route('dashboard'),
                    active: route().current('dashboard'),
                },
            ],
        },
        ...(isAdmin ? [
            {
                name: 'Users',
                icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                ),
                submenus: [
                    {
                        name: 'All Users',
                        href: route('users.index'),
                        active: route().current('users.index'),
                    },
                    {
                        name: 'Roles',
                        href: route('dashboard'),
                        active: route().current('dashboard'),
                    },
                ],
            }
        ] : []),
    ];

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* Sidebar */}
            <div className="hidden md:flex md:flex-shrink-0">
                <div className="flex flex-col w-64 border-r border-gray-200 bg-white">
                    <div className="flex items-center h-16 px-4 border-b border-gray-200">
                        <Link href="/">
                            <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                        </Link>
                    </div>
                    <div className="flex flex-col flex-grow overflow-y-auto">
                        <nav className="flex-1 px-2 py-4 space-y-1">
                            {menuItems.map((item, index) => (
                                <div key={index}>
                                    {item.href ? (
                                        <NavLink
                                            href={item.href}
                                            active={item.active}
                                            className="flex items-center px-2 py-2 text-sm font-medium rounded-md group"
                                        >
                                            <span className="mr-3">{item.icon}</span>
                                            {item.name}
                                        </NavLink>
                                    ) : (
                                        <div>
                                            <button
                                                onClick={() => toggleMenu(item.name)}
                                                className={`flex items-center w-full px-2 py-2 text-sm font-medium rounded-md group ${expandedMenus[item.name] ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                                            >
                                                <span className="mr-3">{item.icon}</span>
                                                {item.name}
                                                <svg
                                                    className={`ml-auto h-5 w-5 transform transition-transform ${expandedMenus[item.name] ? 'rotate-90' : ''}`}
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                            {expandedMenus[item.name] && item.submenus && (
                                                <div className="pl-11 py-1 space-y-1">
                                                    {item.submenus.map((subitem, subIndex) => (
                                                        <NavLink
                                                            key={subIndex}
                                                            href={subitem.href}
                                                            active={subitem.active}
                                                            className="flex items-center px-2 py-2 text-sm font-medium rounded-md group text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                                        >
                                                            {subitem.name}
                                                        </NavLink>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>
                    </div>
                    <div className="p-4 border-t border-gray-200">
                        <div className="flex items-center">
                            <Dropup>
                                <Dropup.Trigger>
                                    <button className="flex items-center text-sm rounded-full focus:outline-none">
                                        <span className="sr-only">Open user menu</span>
                                        <div className="flex items-center">
                                            <div className="mr-3">
                                                <div className="text-sm font-medium text-gray-700">{user.name}</div>
                                                <div className="text-xs text-gray-500">{user.email}</div>
                                            </div>
                                            <img
                                                className="h-8 w-8 rounded-full"
                                                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                                alt=""
                                            />
                                        </div>
                                    </button>
                                </Dropup.Trigger>

                                <Dropup.Content>
                                    <Dropup.Link href={route('profile.edit')}>
                                        Profile
                                    </Dropup.Link>
                                    <Dropup.Link
                                        href={route('logout')}
                                        method="post"
                                        as="button"
                                    >
                                        Log Out
                                    </Dropup.Link>
                                </Dropup.Content>
                            </Dropup>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile sidebar */}
            <div className="md:hidden">
                <div className={`fixed inset-0 z-40 ${showingNavigationDropdown ? 'block' : 'hidden'}`}>
                    <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setShowingNavigationDropdown(false)}></div>
                    <div className="fixed inset-y-0 left-0 flex flex-col w-5/6 max-w-sm bg-white">
                        <div className="flex items-center h-16 px-4 border-b border-gray-200">
                            <Link href="/">
                                <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                            </Link>
                        </div>
                        <div className="flex flex-col flex-grow overflow-y-auto">
                            <nav className="flex-1 px-2 py-4 space-y-1">
                                {menuItems.map((item, index) => (
                                    <div key={index}>
                                        {item.href ? (
                                            <ResponsiveNavLink
                                                href={item.href}
                                                active={item.active}
                                                className="flex items-center px-2 py-2 text-sm font-medium rounded-md group"
                                            >
                                                <span className="mr-3">{item.icon}</span>
                                                {item.name}
                                            </ResponsiveNavLink>
                                        ) : (
                                            <div>
                                                <button
                                                    onClick={() => toggleMenu(item.name)}
                                                    className={`flex items-center w-full px-2 py-2 text-sm font-medium rounded-md group ${expandedMenus[item.name] ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                                                >
                                                    <span className="mr-3">{item.icon}</span>
                                                    {item.name}
                                                    <svg
                                                        className={`ml-auto h-5 w-5 transform transition-transform ${expandedMenus[item.name] ? 'rotate-90' : ''}`}
                                                        viewBox="0 0 20 20"
                                                        fill="currentColor"
                                                    >
                                                        <path
                                                            fillRule="evenodd"
                                                            d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                                            clipRule="evenodd"
                                                        />
                                                    </svg>
                                                </button>
                                                {expandedMenus[item.name] && item.submenus && (
                                                    <div className="pl-11 py-1 space-y-1">
                                                        {item.submenus.map((subitem, subIndex) => (
                                                            <ResponsiveNavLink
                                                                key={subIndex}
                                                                href={subitem.href}
                                                                active={subitem.active}
                                                                className="flex items-center px-2 py-2 text-sm font-medium rounded-md group text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                                            >
                                                                {subitem.name}
                                                            </ResponsiveNavLink>
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </nav>
                        </div>
                        <div className="p-4 border-t border-gray-200">
                            <div className="flex items-center">
                                <div className="mr-3">
                                    <div className="text-sm font-medium text-gray-700">{user.name}</div>
                                    <div className="text-xs text-gray-500">{user.email}</div>
                                </div>
                                <img
                                    className="h-8 w-8 rounded-full"
                                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                    alt=""
                                />
                            </div>
                            <div className="mt-3 space-y-1">
                                <ResponsiveNavLink href={route('profile.edit')}>
                                    Profile
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    method="post"
                                    href={route('logout')}
                                    as="button"
                                >
                                    Log Out
                                </ResponsiveNavLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main content */}
            <div className="flex flex-col flex-1 overflow-hidden">
                {/* Mobile top navigation */}
                <div className="md:hidden">
                    <div className="flex items-center justify-between h-16 px-4 bg-white border-b border-gray-200">
                        <button
                            onClick={() => setShowingNavigationDropdown(true)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            </svg>
                        </button>
                        <Link href="/">
                            <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                        </Link>
                        <div className="flex items-center">
                            <Dropdown>
                                <Dropdown.Trigger>
                                    <button className="flex items-center text-sm rounded-full focus:outline-none">
                                        <span className="sr-only">Open user menu</span>
                                        <img
                                            className="h-8 w-8 rounded-full"
                                            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                                            alt=""
                                        />
                                    </button>
                                </Dropdown.Trigger>

                                <Dropdown.Content>
                                    <Dropdown.Link href={route('profile.edit')}>
                                        Profile
                                    </Dropdown.Link>
                                    <Dropdown.Link
                                        href={route('logout')}
                                        method="post"
                                        as="button"
                                    >
                                        Log Out
                                    </Dropdown.Link>
                                </Dropdown.Content>
                            </Dropdown>
                        </div>
                    </div>
                </div>

                {header && (
                    <header className="bg-white shadow">
                        <div className="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
                            {header}
                        </div>
                    </header>
                )}

                <main className="flex-1 overflow-auto focus:outline-none">
                    <div className="py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}