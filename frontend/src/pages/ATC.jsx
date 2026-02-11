import React from 'react';

export default function ATC() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Automatic Train Control (ATC)</h2>
      <p className="text-gray-600 mb-4">ATC status dashboard and live feed placeholder. Integrate signaling and safety feeds here.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">Signals: OK</div>
        <div className="bg-white p-4 rounded shadow">Track Health: Nominal</div>
      </div>
    </div>
  );
}
