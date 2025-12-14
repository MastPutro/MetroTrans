export default function GrafikMeteringGenset() {
  return (
    <div className="p-4 space-y-6">

      <div className="flex flex-wrap justify-between items-center">
        <h2 className="text-xl font-bold">Grafik Metering Genset <span className="font-normal text-gray-500">Site Surabaya</span></h2>
        <div className="flex items-center gap-2">
          <select className="border rounded text-sm">
            <option>Months</option>
          </select>
          <input type="text" value="July 2025" readOnly className="border rounded text-sm" />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Check</button>
          <button className="bg-red-600 text-white px-4 py-2 rounded">History</button>
          <button className="bg-blue-700 text-white px-4 py-2 rounded">Update Metering</button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded border bg-white p-4 shadow">
          <p className="text-blue-700 font-semibold">RUN HOURS</p>
          <p className="text-2xl font-bold">0.00 <span className="text-sm font-normal">Hours</span></p>
        </div>
        <div className="rounded border bg-white p-4 shadow">
          <p className="text-green-600 font-semibold">LEVEL SOLAR</p>
          <p className="text-2xl font-bold">0 <span className="text-sm font-normal">Liter</span></p>
        </div>
        <div className="rounded border bg-white p-4 shadow">
          <p className="text-cyan-600 font-semibold">BATTERY VOLTAGE</p>
          <p className="text-2xl font-bold">0 <span className="text-sm font-normal">Volt</span></p>
        </div>
      </div>

      {/* Output Voltage Section */}
      <div className="rounded border bg-white shadow">
        <div className="border-b p-3 font-semibold text-blue-700">Output Voltage (3 Phase)</div>
        <div className="p-4 grid grid-cols-3 gap-4">
          {["R-S", "S-T", "R-T"].map((label, idx) => (
            <div key={idx} className="flex flex-col items-center border rounded p-2">
              <span className="text-sm">{`Tegangan ${label} (3 Phase)`}</span>
              <span className="text-xl font-bold">0 V</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded border bg-white shadow">
        <div className="border-b p-3 font-semibold text-blue-700">Output Voltage (1 Phase)</div>
        <div className="p-4 grid grid-cols-3 gap-4">
          {["R-N", "S-N", "T-N"].map((label, idx) => (
            <div key={idx} className="flex flex-col items-center border rounded p-2">
              <span className="text-sm">{`Tegangan ${label} (1 Phase)`}</span>
              <span className="text-xl font-bold">0 V</span>
            </div>
          ))}
        </div>
      </div>

      {/* Frequency */}
      <div className="rounded border bg-white shadow">
        <div className="border-b p-3 font-semibold text-blue-700">Frequency</div>
        <div className="p-4 text-center text-xl font-bold">0 Hz</div>
      </div>

    </div>
  )
}
