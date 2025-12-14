import React from 'react';

export default function EncoderModulator() {
  return (
    <div className="p-4 space-y-8">
      
      {/* Section Encoder / Multiplexer */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold">Encoder / Multiplexer</h2>
          <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Update Data Encoder</button>
        </div>

        <div className="bg-gray-700 p-4 rounded-md">
          <p className="text-white text-center font-bold mb-4">Sumavision RD</p>
          <div className="grid grid-cols-4 gap-4">
            {/* Baris pertama */}
            {['ASI 1', 'ASI 2', 'ASI 3', 'ASI 4', 'ASI 5', 'CV1', 'CV2', 'AUDIO1', 'AUDIO2', 'SDI 1', 'SDI 2', 'HDMI 1', 'HDMI 2'].map((label, idx) => (
              <div key={idx} className="bg-white text-center p-2 rounded">
                <p className="text-sm font-medium">{label}</p>
                <div className="text-xl">🔘</div>
              </div>
            ))}

            {/* Tambahkan baris berikutnya jika perlu */}
          </div>
        </div>

        <p className="text-sm text-gray-500 mt-2">Last Updated 15 September 2022</p>
      </div>

      {/* Section Modulator */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-lg font-semibold">Modulator</h2>
          <button className="bg-blue-600 text-white px-3 py-1 rounded text-sm">Update Data Modulator</button>
        </div>

        <p className="text-center font-bold mb-4">TEAMCAST</p>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            { label: 'CHANNEL', value: '25 UHF (506 MHz)', icon: '🖥️' },
            { label: 'BANDWIDTH', value: '33 Mbps', icon: '📊' },
            { label: 'MODULASI', value: '64QAM', icon: '〰️' },
            { label: 'GUARD INTERVAL', value: '1/16', icon: '🛡️' },
            { label: 'FFT', value: '32k', icon: '⏹️' },
            { label: 'CODE RATE', value: '4/5', icon: '🎛️' },
            { label: 'PILOT PATTERN', value: 'PP4', icon: '🏁' },
          ].map((item, idx) => (
            <div key={idx} className="border rounded bg-white p-4 flex flex-col items-center justify-center text-center">
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-xs font-semibold">{item.label}</p>
              <p className="text-sm font-bold">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
