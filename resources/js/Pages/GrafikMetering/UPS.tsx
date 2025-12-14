export default function GrafikMeteringSocomec160KVA() {
    return (
        <div className="p-4 space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">
                    Grafik Metering Socomec 160KVA
                    <span className="ml-1 font-normal text-gray-500">Site Surabaya</span>
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                    <select className="rounded border-gray-300 text-sm">
                        <option>Today</option>
                    </select>
                    <input type="text" value="16 July 2025" readOnly className="rounded border-gray-300 text-sm" />
                    <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Check</button>
                    <button className="rounded bg-red-600 px-3 py-2 text-white text-sm hover:bg-red-700">History</button>
                    <button className="rounded bg-blue-700 px-3 py-2 text-white text-sm hover:bg-blue-800">Update Metering</button>
                </div>
            </div>

            {/* Load Section */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Load</div>
                <div className="p-4 text-sm text-gray-500 space-y-1">
                    <p>00:00 : 20%</p>
                    <p>04:00 : 20%</p>
                    <p>06:00 : 0%</p>
                    <p>08:00 : 20%</p>
                    <p>12:00 : 20%</p>
                </div>
            </div>

            {/* Load Output Phase */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Load Output Phase</div>
                <div className="p-4">
                    {[20, 20, 20, 20].map((value, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm my-1">
                            <span>{idx * 2}:00</span>
                            <div className="w-2/3 bg-gray-200 rounded">
                                <div className="h-4 bg-green-500 rounded" style={{ width: `${value}%` }}></div>
                            </div>
                            <span>{value}%</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Output Voltage 3 Phase */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Output Voltage (3 Phase)</div>
                <div className="p-4 text-sm text-gray-500 space-y-1">
                    <p>00:00 : 800V</p>
                    <p>04:00 : 820V</p>
                    <p>08:00 : 810V</p>
                    <p>12:00 : 805V</p>
                </div>
            </div>

            {/* Output Voltage 1 Phase */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Output Voltage (1 Phase)</div>
                <div className="p-4 text-sm text-gray-500 space-y-1">
                    <p>00:00 : 220V</p>
                    <p>04:00 : 220V</p>
                    <p>08:00 : 220V</p>
                    <p>12:00 : 220V</p>
                </div>
            </div>

        </div>
    );
}
