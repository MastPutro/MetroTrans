import React from 'react';

export default function UPS() {
  return (
    <div className="p-4 space-y-6">
      
      <h2 className="text-2xl font-bold">
        Uninterruptible Power Supply (UPS) <span className="font-normal text-gray-500">Site Surabaya</span>
      </h2>

      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-500">
          <span className="font-semibold">Last Updated</span> 17 April 2020
        </p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Update Data
        </button>
      </div>

      <div className="bg-white rounded border shadow p-4">
        {/* Tabs */}
        <div className="flex gap-4 border-b mb-4">
          <button className="text-blue-600 font-semibold border-b-2 border-blue-600 px-2">UPS 1</button>
          <button className="text-blue-600 font-semibold px-2">UPS 2</button>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          {/* Form Left */}
          <div className="space-y-2">
            <Select label="Status" value="LOAD PROTECT" />
            <Select label="Merk" value="SOCOMEC" />
            <Input label="Kapasitas" value="160" />
            <Select label="Jenis Phase" value="3 PHASE (R, S, T, N)" />
            <Input label="Tanggal Pemasangan" value="December 2017" />
          </div>

          {/* Form Right */}
          <div className="space-y-2">
            <Select label="Kondisi" value="NORMAL" />
            <Select label="Jenis Baterai" value="12V 100AH" />
            <Select label="Jumlah Baterai" value="64 Pcs (Ex. 160kVA Socomec)" />
            <Textarea label="Keterangan" value="NORMAL" />
          </div>

        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-2 mt-6">
          <button className="bg-red-600 text-white px-4 py-2 rounded">History Trouble</button>
          <button className="bg-yellow-400 text-white px-4 py-2 rounded">History Maintenance</button>
        </div>

      </div>
    </div>
  );
}

/** Components */
function Input({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-sm text-gray-700 font-medium">{label}</label>
      <input
        type="text"
        value={value}
        readOnly
        className="w-full border bg-gray-100 rounded px-3 py-2 text-sm"
      />
    </div>
  );
}

function Select({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-sm text-gray-700 font-medium">{label}</label>
      <select
        value={value}
        disabled
        className="w-full border bg-gray-100 rounded px-3 py-2 text-sm"
      >
        <option>{value}</option>
      </select>
    </div>
  );
}

function Textarea({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-sm text-gray-700 font-medium">{label}</label>
      <textarea
        value={value}
        readOnly
        className="w-full border bg-gray-100 rounded px-3 py-2 text-sm resize-none"
        rows={3}
      />
    </div>
  );
}
