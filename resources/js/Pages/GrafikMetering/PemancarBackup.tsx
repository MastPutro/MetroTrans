export default function GrafikMeteringDB25KW() {
    return (
        <div className="p-4 space-y-6">

            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">
                    Grafik Metering DB 2.5KW (Digital)
                    <span className="ml-1 font-normal text-gray-500">Site Surabaya</span>
                </h2>

                <div className="flex flex-wrap items-center gap-2">
                    <select className="rounded border-gray-300 text-sm">
                        <option>Today</option>
                    </select>
                    <input type="text" value="16 July 2025" readOnly className="rounded border-gray-300 text-sm" />
                    <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Check</button>
                    <button className="rounded bg-green-600 px-3 py-2 text-white text-sm hover:bg-green-700">Input Content</button>
                    <button className="rounded bg-red-600 px-3 py-2 text-white text-sm hover:bg-red-700">History</button>
                    <button className="rounded bg-blue-700 px-3 py-2 text-white text-sm hover:bg-blue-800">Update Metering</button>
                </div>
            </div>

            {/* Main Power Section */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Main Power</div>
                <div className="p-4 text-sm text-gray-500 space-y-1">
                    <p>00:00 : 0 Wps</p>
                    <p>02:00 : 0 Wps</p>
                    <p>04:00 : 0 Wps</p>
                    <p>06:00 : 0 Wps</p>
                    <p>08:00 : 0 Wps</p>
                    <p>10:00 : 0 Wps</p>
                    <p>12:00 : 0 Wps</p>
                </div>
            </div>

            {/* Temperature Section */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Temperature</div>
                <div className="p-4 space-y-2">
                    {[0, 0, 0, 0].map((value, index) => (
                        <div key={index} className="flex items-center justify-between text-sm">
                            <span>{index * 2}:00</span>
                            <div className="w-2/3 bg-gray-200 rounded">
                                <div className="h-4 bg-blue-500 rounded" style={{ width: `${value}%` }}></div>
                            </div>
                            <span>{value}°C</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Forward Output HPA */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Forward Output HPA</div>
                <div className="p-4 text-sm text-gray-500 space-y-1">
                    <p>00:00 : 0 Wrms</p>
                    <p>04:00 : 0 Wrms</p>
                    <p>08:00 : 0 Wrms</p>
                    <p>12:00 : 0 Wrms</p>
                </div>
            </div>

            {/* Reflect Output HPA */}
            <div className="rounded border bg-white shadow">
                <div className="border-b px-4 py-2 font-semibold text-blue-700">Reflect Output HPA</div>
                <div className="p-4 text-sm text-gray-500 space-y-1">
                    <p>00:00 : 0 Wrms</p>
                    <p>04:00 : 0 Wrms</p>
                    <p>08:00 : 0 Wrms</p>
                    <p>12:00 : 0 Wrms</p>
                </div>
            </div>

        </div>
    );
}
