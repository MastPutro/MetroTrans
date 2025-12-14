import React from 'react';

export default function AntennaTower() {
    return (
        <div className="p-4 space-y-4">
            <h2 className="text-xl font-bold">
                Antenna <span className="text-blue-600">&amp;</span> Tower <span className="font-normal text-gray-500">Site Surabaya</span>
            </h2>

            <div className="border rounded-lg bg-white shadow p-4">
                {/* Tab Menu */}
                <div className="flex space-x-4 mb-4">
                    <button className="text-blue-600 font-semibold border-b-2 border-blue-600">Main</button>
                    <button className="text-gray-600 hover:text-blue-600">Backup</button>
                    <button className="text-gray-600 hover:text-blue-600">Tower</button>
                </div>

                {/* Last Updated */}
                <p className="text-sm text-gray-500 mb-4">
                    <span className="font-semibold">Last Updated</span>
                </p>

                {/* Form Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {/* Left Column */}
                    <div className="space-y-3">
                        {[
                            'Jenis',
                            'Tinggi Panel',
                            'Merk',
                            'Channel',
                            'Return Loss (dB)',
                            'S.W.R',
                            'Jumlah Panel',
                        ].map((label, idx) => (
                            <div key={idx}>
                                <label className="block text-sm font-medium text-gray-700">{label}</label>
                                <input
                                    type="text"
                                    readOnly
                                    className="w-full bg-gray-100 rounded border px-3 py-2 text-sm"
                                />
                            </div>
                        ))}

                        {/* Arah Panel */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">
                                Arah Panel (degree °)
                            </label>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4].map((num) => (
                                    <input
                                        key={num}
                                        type="text"
                                        readOnly
                                        className="flex-1 bg-gray-100 rounded border px-3 py-2 text-sm"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-3">
                        {[
                            'Merk Splitter',
                            'Jumlah Splitter',
                            'Jumlah Jumper',
                            'Merk Feeder',
                            'Ukuran Feeder',
                            'Panjang Feeder (m)',
                        ].map((label, idx) => (
                            <div key={idx}>
                                <label className="block text-sm font-medium text-gray-700">{label}</label>
                                <input
                                    type="text"
                                    readOnly
                                    className="w-full bg-gray-100 rounded border px-3 py-2 text-sm"
                                />
                            </div>
                        ))}

                        {/* Keterangan */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Keterangan</label>
                            <textarea
                                readOnly
                                rows={3}
                                className="w-full bg-gray-100 rounded border px-3 py-2 text-sm"
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Update Button */}
                <div className="mt-6 text-right">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded inline-flex items-center gap-2">
                        <i className="fas fa-pen"></i> Update Data
                    </button>
                </div>
            </div>

            {/* Footer */}
            <p className="text-center text-xs text-gray-400 mt-4">
                Copyright © Metro Transmisi Indonesia 2024
            </p>
        </div>
    );
}
