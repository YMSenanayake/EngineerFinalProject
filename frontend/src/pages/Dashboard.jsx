import React, { useEffect, useState } from 'react';

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, onTime: 0, delayed: 0, lastUpdated: null });

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('http://localhost:3000/api/trains');
        const data = await res.json();
        const total = Array.isArray(data) ? data.length : 0;
        const onTime = data.filter(t => t.status === 'On Time').length;
        const delayed = data.filter(t => t.status === 'Delayed').length;
        const lastUpdated = data.reduce((acc, t) => acc && new Date(acc) > new Date(t.lastUpdated) ? acc : t.lastUpdated, null);
        setStats({ total, onTime, delayed, lastUpdated });
      } catch (err) {
        console.error('Failed to fetch trains:', err);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Operations Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-white rounded-lg shadow">
          <div className="text-sm text-gray-500">Active Trains</div>
          <div className="text-3xl font-bold mt-2">{stats.total}</div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow">
          <div className="text-sm text-gray-500">On Time</div>
          <div className="text-3xl font-bold mt-2 text-green-600">{stats.onTime}</div>
        </div>

        <div className="p-4 bg-white rounded-lg shadow">
          <div className="text-sm text-gray-500">Delayed</div>
          <div className="text-3xl font-bold mt-2 text-orange-600">{stats.delayed}</div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold mb-2">Recent Updates</h3>
        <div className="text-sm text-gray-600">Last updated: {stats.lastUpdated ? new Date(stats.lastUpdated).toLocaleString() : '—'}</div>
        <p className="text-xs text-gray-400 mt-2">This dashboard shows a quick operational summary. Expand to add charts, live feeds, and alerts.</p>
      </div>
    </div>
  );
}
