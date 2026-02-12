import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Privacy from '@pages/Privacy';
import Studio from '@pages/Studio';
import Terms from '@pages/Terms';
import About from '@pages/About';
import Help from '@pages/Help';
import Home from '@pages/Home';
import Presets from '@pages/Presets';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/presets" element={<Presets />} />
        <Route path="/help" element={<Help />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </div>
  );
}

export default App;
