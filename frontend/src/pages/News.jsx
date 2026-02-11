import React, { useEffect, useState } from 'react';

export default function News() {
  const [items, setItems] = useState([]);
  const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API}/api/news`);
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error('Failed to load news:', err);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Railway News</h2>
      <div className="space-y-4">
        {items.length === 0 ? (
          <div className="text-gray-500">No news yet.</div>
        ) : (
          items.map(n => (
            <div key={n._id} className="bg-white p-4 rounded shadow">
              <h3 className="font-semibold">{n.title}</h3>
              <div className="text-xs text-gray-400">{new Date(n.createdAt).toLocaleString()}</div>
              <p className="text-gray-600 text-sm mt-1">{n.body}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
