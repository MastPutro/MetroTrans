import React from 'react';

export default function PerangkatTransmisi() {
    return (
        <div className="p-4 space-y-4">
            <h2 className="text-xl font-bold">
                Perangkat Transmisi <span className="font-normal text-gray-500">Site Surabaya</span>
            </h2>

            <div className="border rounded-lg bg-white shadow p-4">
                {/* Tab Menu */}
                <div className="flex space-x-4 mb-4">
                    <button className="text-blue-600 font-semibold border-b-2 border-blue-600">Analog</button>
                    <button className="text-gray-600 hover:text-blue-600">Digital</button>
                    <button className="text-gray-600 hover:text-blue-600">Backup</button>
                </div>

                {/* Last Updated */}
                <p className="text-sm text-gray-500 mb-4">
                    <span className="font-semibold">Last Updated</span> 06 January 2023
                </p>

                {/* Form Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {/* Left Column */}
                    <div className="space-y-3">
                        {[
                            ['Status', 'OFF'],
                            ['Exciter Used', 'BACKUP EXCITER'],
                            ['Channel', '54'],
                            ['Freq. Video (MHz)', '735.25'],
                            ['Freq. Audio (MHz)', '740.75'],
                            ['Power (W)', '20000 (Ex: NEC)'],
                            ['Running Power (W)', '20000'],
                            ['Reflect (W)', '0'],
                            ['S.W.R', '0'],
                        ].map(([label, value], idx) => (
                            <div key={idx}>
                                <label className="block text-sm font-medium text-gray-700">{label}</label>
                                <input
                                    type="text"
                                    value={value}
                                    readOnly
                                    className="w-full bg-gray-100 rounded border px-3 py-2 text-sm"
                                />
                            </div>
                        ))}
                    </div>

                    {/* Right Column */}
                    <div className="space-y-3">
                        {[
                            ['Suhu (°C)', '40'],
                            ['Merk Exciter', 'NEC'],
                            ['Merk Exciter Backup', 'NEC'],
                            ['Merk HPA', 'NEC'],
                            ['Merk Power Supply', 'NEC'],
                            ['Jumlah Content Siaran', '1'],
                            ['Nama Content Siaran', 'METROTV'],
                        ].map(([label, value], idx) => (
                            <div key={idx}>
                                <label className="block text-sm font-medium text-gray-700">{label}</label>
                                <input
                                    type="text"
                                    value={value}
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
                                value="NORMAL"
                                className="w-full bg-gray-100 rounded border px-3 py-2 text-sm"
                                rows={3}
                            />
                        </div>
                    </div>
                </div>

                {/* Button Actions */}
                <div className="flex justify-between items-center mt-6">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2">
                        <i className="fas fa-pen"></i> Update Data
                    </button>

                    <div className="space-x-2">
                        <button className="bg-red-600 text-white px-4 py-2 rounded">
                            History Trouble
                        </button>
                        <button className="bg-yellow-400 text-black px-4 py-2 rounded">
                            History Maintenance
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
