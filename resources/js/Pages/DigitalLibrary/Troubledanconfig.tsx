import React from 'react';
import { Head } from '@inertiajs/react';

export default function TroubleshootIndex() {
    return (
        <>
            <Head title="Panduan Troubleshoot & Konfigurasi Perangkat" />

            <div className="py-6 px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Panduan Troubleshoot & Konfigurasi Perangkat
                    </h2>
                    <button
                        className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md shadow"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" />
                        </svg>
                        Upload Tutorial
                    </button>
                </div>

                <div className="bg-white shadow rounded-lg overflow-hidden">
                    <div className="px-6 py-3 border-b text-blue-600 font-semibold">
                        Table Tutorial
                    </div>

                    <div className="p-4 overflow-x-auto">
                        <div className="flex justify-end mb-3">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="border rounded-md px-3 py-1 text-sm"
                            />
                        </div>

                        <table className="min-w-full border text-sm">
                            <thead className="bg-gray-50 text-gray-700">
                                <tr>
                                    <th className="px-4 py-2 border">No</th>
                                    <th className="px-4 py-2 border">Jenis Tutorial</th>
                                    <th className="px-4 py-2 border">Title</th>
                                    <th className="px-4 py-2 border">Last Update</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="px-4 py-2 border text-center" colSpan={4}>
                                        No data available in table
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                        <div className="flex justify-end items-center mt-4 gap-2">
                            <button className="px-3 py-1 border rounded hover:bg-gray-100">Previous</button>
                            <button className="px-3 py-1 border rounded hover:bg-gray-100">Next</button>
                        </div>
                    </div>
                </div>

                <p className="text-center text-sm text-gray-500 mt-8">
                    Copyright © Metro Transmisi Indonesia 2024
                </p>
            </div>
        </>
    );
}
