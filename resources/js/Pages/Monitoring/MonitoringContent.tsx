import { useState } from 'react';

export default function MonitoringContent() {
  const [date, setDate] = useState('2025-07-16');
  const slots = [
    {
      title: 'LOKAL KONTEN METRO TV PUKUL 00:30 S/D 02:00 WIB',
      image: null,
      status: '-',
      keterangan: '-',
    },
    {
      title: 'LOKAL KONTEN PUKUL METRO TV 13:00 S/D 14:00 WIB',
      image: null,
      status: '-',
      keterangan: '-',
    },
  ];

  return (
    <div className="p-4 bg-white rounded shadow">
      <h1 className="text-2xl font-bold mb-4">
        Monitoring Content <span className="text-gray-500">Site Surabaya</span>
      </h1>

      <div className="flex items-center gap-2 mb-6">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border rounded px-3 py-2"
        />
        <button className="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded">
          Generate Report
        </button>
      </div>

      {slots.map((slot, index) => (
        <div key={index} className="mb-6 border rounded-lg overflow-hidden shadow-sm">
          <div className="bg-gray-100 px-4 py-2 font-semibold text-primary-700">
            {slot.title}
          </div>
          <div className="flex flex-col md:flex-row p-4 gap-4">
            <div className="flex-1 flex items-center justify-center border rounded bg-gray-50">
              {slot.image ? (
                <img src={slot.image} alt="Uploaded Content" className="max-h-64 object-contain" />
              ) : (
                <div className="text-center text-gray-400 text-sm">
                  <img src="/no-image-placeholder.png" alt="No Image" className="mx-auto mb-2 h-32" />
                  NO IMAGE AVAILABLE
                </div>
              )}
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex border rounded p-2">
                <div className="w-32 font-medium">Status</div>
                <div className="flex-1">{slot.status}</div>
              </div>
              <div className="flex border rounded p-2">
                <div className="w-32 font-medium">Keterangan</div>
                <div className="flex-1">{slot.keterangan}</div>
              </div>
              <div className="flex border rounded p-2">
                <input type="file" className="w-full" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
