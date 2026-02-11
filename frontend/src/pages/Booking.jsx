import React from 'react';

export default function Booking() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Train Booking</h2>
      <p className="text-gray-600 mb-6">Quick booking interface coming soon. For now use the search on the homepage or contact your agent.</p>

      <div className="bg-white p-6 rounded-lg shadow">
        <label className="block text-sm font-medium text-gray-700">From</label>
        <input className="mt-2 p-3 border rounded w-full" placeholder="Departure city" />

        <label className="block text-sm font-medium text-gray-700 mt-4">To</label>
        <input className="mt-2 p-3 border rounded w-full" placeholder="Arrival city" />

        <div className="mt-4 flex gap-2">
          <input type="date" className="p-3 border rounded w-full" />
          <select className="p-3 border rounded w-40">
            <option>1 Passenger</option>
            <option>2+ Passengers</option>
          </select>
        </div>

        <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded">Search Trains</button>
      </div>
    </div>
  );
}
