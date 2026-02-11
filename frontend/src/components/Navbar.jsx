import React from 'react';

export default function Navbar({ active, onNavigate }) {
  const links = [
    { key: 'home', label: 'Home' },
    { key: 'booking', label: 'Train Booking' },
    { key: 'schedules', label: 'Schedules' },
    { key: 'news', label: 'News' },
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'atc', label: 'ATC' },
    { key: 'admin', label: 'Admin' }
  ];

  return (
    <header className="bg-white shadow">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-blue-600 font-extrabold text-xl">TrainGo</div>
          <div className="text-sm text-gray-500">Live Tracking & Booking</div>
        </div>

        <nav className="hidden md:flex items-center gap-2">
          {links.map((l) => (
            <button
              key={l.key}
              onClick={() => onNavigate(l.key)}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                active === l.key ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="md:hidden">
          <select
            className="border rounded-md p-1"
            value={active}
            onChange={(e) => onNavigate(e.target.value)}
          >
            {links.map(l => <option key={l.key} value={l.key}>{l.label}</option>)}
          </select>
        </div>
      </div>
    </header>
  );
}
