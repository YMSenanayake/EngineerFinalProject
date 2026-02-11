import React, { useEffect, useState } from 'react';

export default function Admin() {
  const [news, setNews] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [newsForm, setNewsForm] = useState({ title: '', body: '' });
  const [scheduleForm, setScheduleForm] = useState({ trainId: '', route: '', departure: '', arrival: '', days: '' });
  const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const [ns, ss] = await Promise.all([
        fetch(`${API}/api/news`).then(r => r.json()),
        fetch(`${API}/api/schedules`).then(r => r.json())
      ]);
      setNews(ns);
      setSchedules(ss);
    } catch (err) {
      console.error('Failed to load admin data', err);
    }
  }

  async function createNews(e) {
    e.preventDefault();
    try {
      const res = await fetch(`${API}/api/news`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(newsForm) });
      const created = await res.json();
      setNews([created, ...news]);
      setNewsForm({ title: '', body: '' });
    } catch (err) { console.error(err); }
  }

  async function deleteNews(id) {
    if (!confirm('Delete this news item?')) return;
    await fetch(`${API}/api/news/${id}`, { method: 'DELETE' });
    setNews(news.filter(n => n._id !== id));
  }

  async function createSchedule(e) {
    e.preventDefault();
    try {
      const payload = { ...scheduleForm, days: scheduleForm.days.split(',').map(s => s.trim()) };
      const res = await fetch(`${API}/api/schedules`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const created = await res.json();
      setSchedules([created, ...schedules]);
      setScheduleForm({ trainId: '', route: '', departure: '', arrival: '', days: '' });
    } catch (err) { console.error(err); }
  }

  async function deleteSchedule(id) {
    if (!confirm('Delete this schedule?')) return;
    await fetch(`${API}/api/schedules/${id}`, { method: 'DELETE' });
    setSchedules(schedules.filter(s => s._id !== id));
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-4">Admin Console</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Create News</h3>
          <form onSubmit={createNews} className="space-y-2">
            <input className="w-full p-2 border rounded" placeholder="Title" value={newsForm.title} onChange={e => setNewsForm({...newsForm, title: e.target.value})} />
            <textarea className="w-full p-2 border rounded" placeholder="Body" value={newsForm.body} onChange={e => setNewsForm({...newsForm, body: e.target.value})} />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Publish</button>
          </form>

          <div className="mt-4">
            <h4 className="font-semibold">Existing News</h4>
            <div className="space-y-2 mt-2">
              {news.map(n => (
                <div key={n._id} className="p-2 border rounded flex justify-between items-start">
                  <div>
                    <div className="font-semibold">{n.title}</div>
                    <div className="text-xs text-gray-500">{new Date(n.createdAt).toLocaleString()}</div>
                    <div className="text-sm mt-1">{n.body}</div>
                  </div>
                  <div className="ml-4 flex flex-col gap-2">
                    <button onClick={() => deleteNews(n._id)} className="text-red-600">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Create Schedule</h3>
          <form onSubmit={createSchedule} className="space-y-2">
            <input className="w-full p-2 border rounded" placeholder="Train ID" value={scheduleForm.trainId} onChange={e => setScheduleForm({...scheduleForm, trainId: e.target.value})} />
            <input className="w-full p-2 border rounded" placeholder="Route (Colombo → Kandy)" value={scheduleForm.route} onChange={e => setScheduleForm({...scheduleForm, route: e.target.value})} />
            <div className="flex gap-2">
              <input className="w-1/2 p-2 border rounded" placeholder="Dep" value={scheduleForm.departure} onChange={e => setScheduleForm({...scheduleForm, departure: e.target.value})} />
              <input className="w-1/2 p-2 border rounded" placeholder="Arr" value={scheduleForm.arrival} onChange={e => setScheduleForm({...scheduleForm, arrival: e.target.value})} />
            </div>
            <input className="w-full p-2 border rounded" placeholder="Days (comma separated)" value={scheduleForm.days} onChange={e => setScheduleForm({...scheduleForm, days: e.target.value})} />
            <button className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
          </form>

          <div className="mt-4">
            <h4 className="font-semibold">Schedules</h4>
            <div className="space-y-2 mt-2">
              {schedules.map(s => (
                <div key={s._id} className="p-2 border rounded flex justify-between items-center">
                  <div>
                    <div className="font-semibold">{s.trainId} — {s.route}</div>
                    <div className="text-xs text-gray-500">{s.departure} → {s.arrival} • {s.days.join(', ')}</div>
                  </div>
                  <div>
                    <button onClick={() => deleteSchedule(s._id)} className="text-red-600">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
