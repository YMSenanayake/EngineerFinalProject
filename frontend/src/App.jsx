import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Booking from './pages/Booking';
import News from './pages/News';
import Schedules from './pages/Schedules';
import ATC from './pages/ATC';
import Admin from './pages/Admin';

function App() {
  const [page, setPage] = useState('home');

  function renderPage() {
    switch (page) {
      case 'home': return <Home />;
      case 'dashboard': return <Dashboard />;
      case 'booking': return <Booking />;
      case 'news': return <News />;
      case 'schedules': return <Schedules />;
      case 'admin': return <Admin />;
      case 'atc': return <ATC />;
      default: return <Home />;
    }
  }

  return (
    <div>
      <Navbar active={page} onNavigate={setPage} />
      {renderPage()}
    </div>
  );
}

export default App;

