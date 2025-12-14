import React from 'react';

export default function Genset() {
  return (
    <div className="p-6 bg-white shadow rounded-md">
      <h1 className="text-2xl font-bold mb-4">
        Genset <span className="text-gray-500">Site Surabaya</span>
      </h1>

      <div className="text-sm text-gray-600 font-semibold mb-4">
        Last Updated <span className="text-black">17 June 2020</span>
      </div>

      <div className="flex justify-end mb-4">
        <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded flex items-center gap-2 text-sm">
          <i className="fas fa-pen"></i> Update Data
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-4">
          {[
            ['Status Terakhir', 'Normal'],
            ['Merk', 'CUMMINS'],
            ['Kapasitas', '350 KVA'],
            ['Jenis Phase', '3 PHASE (R, S, T, N)'],
            ['Tangki Solar (Ltr)', '10.000'],
            ['Tangki Cadangan (Ltr)', '500'],
            ['Tanggal Pemasangan', 'October 2002'],
            ['Keterangan', 'BAIK'],
          ].map(([label, value], index) => (
            <div key={index}>
              <label className="block text-sm font-medium text-gray-700">{label}</label>
              <input
                type="text"
                value={value}
                readOnly
                className="w-full border rounded px-3 py-2 bg-gray-100"
              />
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div>
          <div className="flex">
            <button className="flex-1 bg-teal-500 text-white py-2 rounded-tl">Update Sparepart</button>
            <button className="flex-1 bg-teal-500 text-white py-2 rounded-tr">History Sparepart</button>
          </div>

          <div className="grid grid-cols-3 gap-2 p-4 bg-gray-50 border border-t-0">
            {[
              ['Penggantian', 'MEDITRANS', '40'],
              ['Oli', 'FLEETGUARD', 'FS1212'],
              ['Filter Oli', 'FLEETGUARD', 'LF3000'],
              ['Filter Solar', '', ''],
              ['Separator Solar', 'DONALDSON', ''],
              ['Filter Udara', '', ''],
              ['V. Belt', '', ''],
              ['Aki', 'Yuasa', '100AH'],
            ].map(([label, merk, kode], index) => (
              <React.Fragment key={index}>
                <div className="col-span-1 text-sm font-medium text-gray-700 pt-2">{label}</div>
                <input
                  type="text"
                  value={merk}
                  readOnly
                  className="border rounded px-2 py-1 bg-gray-100"
                />
                <input
                  type="text"
                  value={kode}
                  readOnly
                  className="border rounded px-2 py-1 bg-gray-100"
                />
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-4 mt-6">
        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded flex items-center gap-2">
          👁️ History Trouble
        </button>
        <button className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded flex items-center gap-2">
          👁️ History Maintenance
        </button>
      </div>
    </div>
  );
}
