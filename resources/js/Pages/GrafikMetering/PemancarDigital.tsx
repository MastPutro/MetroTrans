export default function GrafikMeteringStatic() {
    return (
        <div className="p-4 space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">
                    Grafik Metering NEC 10,9KW (Digital)
                    <span className="ml-1 font-normal text-gray-500">Site Surabaya</span>
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                    <select className="rounded border-gray-300 text-sm">
                        <option value="today">Today</option>
                    </select>
                    <input type="text" value="16 July 2025" readOnly className="rounded border-gray-300 text-sm" />
                    <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Check</button>
                    <button className="rounded bg-green-600 px-3 py-2 text-white text-sm hover:bg-green-700">Input Content</button>
                    <button className="rounded bg-red-600 px-3 py-2 text-white text-sm hover:bg-red-700">History</button>
                    <button className="rounded bg-blue-700 px-3 py-2 text-white text-sm hover:bg-blue-800">Edit Update Metering</button>
                </div>
            </div>

            {/* Section Main Power */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Main Power</div>
                <div className="p-4 space-y-2">
                    <div className="text-sm text-gray-500">00:00 - 02:00: 9.5 kWatt</div>
                    <div className="text-sm text-gray-500">04:00 - 06:00: 0 kWatt (shutdown)</div>
                    <div className="text-sm text-gray-500">08:00 - 12:00: 9 kWatt</div>
                </div>
            </div>

            {/* Section Temperature */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Temperature</div>
                <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <span>00:00</span>
                        <div className="w-2/3 bg-gray-200 rounded">
                            <div className="h-4 bg-blue-500 rounded" style={{ width: '36%' }}></div>
                        </div>
                        <span>36°C</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span>04:00</span>
                        <div className="w-2/3 bg-gray-200 rounded">
                            <div className="h-4 bg-blue-500 rounded" style={{ width: '36%' }}></div>
                        </div>
                        <span>36°C</span>
                    </div>
                    {/* Ulangi untuk waktu lainnya */}
                </div>
            </div>

            {/* Section Exciter A */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Power Exciter A</div>
                <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <span>00:00</span>
                        <div className="w-2/3 bg-gray-200 rounded">
                            <div className="h-4 bg-green-500 rounded" style={{ width: '70%' }}></div>
                        </div>
                        <span>70%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span>06:00</span>
                        <div className="w-2/3 bg-gray-200 rounded">
                            <div className="h-4 bg-red-500 rounded" style={{ width: '0%' }}></div>
                        </div>
                        <span>0%</span>
                    </div>
                </div>
            </div>

            {/* Section Exciter B (sama seperti A) */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Power Exciter B</div>
                <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <span>00:00</span>
                        <div className="w-2/3 bg-gray-200 rounded">
                            <div className="h-4 bg-green-500 rounded" style={{ width: '70%' }}></div>
                        </div>
                        <span>70%</span>
                    </div>
                </div>
            </div>

        </div>
    );
}
