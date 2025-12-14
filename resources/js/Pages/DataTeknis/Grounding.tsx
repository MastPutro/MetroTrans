import React from 'react';

export default function Grounding() {
  return (
    <div className="p-6 bg-white shadow rounded-md">
      <h1 className="text-2xl font-bold mb-4">
        Grounding <span className="text-gray-500">Site Surabaya</span>
      </h1>

      <div className="flex justify-between items-center mb-4">
        <div className="text-sm text-gray-600 font-semibold">Last Updated</div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm flex items-center gap-2">
          <i className="fas fa-pen" /> Update Data
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="border rounded p-4 bg-white shadow-sm">
            <h2 className="text-lg font-semibold text-gray-700">Special title treatment</h2>
            <p className="mt-2 text-sm text-gray-500">
              With supporting text below as a natural lead-in to additional content.
            </p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded text-sm">
              Go somewhere
            </button>
          </div>
        ))}
      </div>

      <footer className="mt-8 text-center text-sm text-gray-500">
        Copyright © Metro Transmisi Indonesia 2024
      </footer>
    </div>
  );
}
