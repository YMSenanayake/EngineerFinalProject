import React, { useEffect, useState } from 'react';

export default function Schedules() {
  const [schedules, setSchedules] = useState([]);
  const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API}/api/schedules`);
        const data = await res.json();
        setSchedules(data);
      } catch (err) {
        console.error('Failed to load schedules:', err);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Train Schedules</h2>
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-sm">Train</th>
              <th className="p-3 text-sm">Route</th>
              <th className="p-3 text-sm">Dep</th>
              <th className="p-3 text-sm">Arr</th>
            </tr>
          </thead>
          <tbody>
            {schedules.length === 0 ? (
              <tr><td className="p-3 text-gray-500" colSpan={4}>No schedules found.</td></tr>
            ) : (
              schedules.map(s => (
                <tr key={s._id} className="border-t">
                  <td className="p-3">{s.trainId}</td>
                  <td className="p-3">{s.route}</td>
                  <td className="p-3">{s.departure}</td>
                  <td className="p-3">{s.arrival}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
