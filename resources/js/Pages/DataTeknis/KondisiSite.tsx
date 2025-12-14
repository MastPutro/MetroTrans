import React from 'react';

export default function KondisiSite() {
    const dummyImages = Array(6).fill('/no-image.png'); // Ubah ke URL image yang sesuai

    return (
        <div className="p-4 space-y-6">
            <h2 className="text-xl font-bold">
                Kondisi Site <span className="font-normal text-gray-500">Surabaya</span>
            </h2>

            {/* Last Updated */}
            <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                    <span className="font-semibold">Last Updated</span> 19 April 2020
                </p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded inline-flex items-center gap-2">
                    <i className="fas fa-pen"></i> Update Data
                </button>
            </div>

            {/* Grid Gambar */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {dummyImages.map((src, idx) => (
                    <div
                        key={idx}
                        className="border rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center"
                    >
                        <img
                            src={src}
                            alt="Site Condition"
                            className="object-contain w-full h-32 p-4"
                        />
                    </div>
                ))}
            </div>

            {/* Footer */}
            <p className="text-center text-xs text-gray-400 mt-6">
                Copyright © Metro Transmisi Indonesia 2024
            </p>
        </div>
    );
}
