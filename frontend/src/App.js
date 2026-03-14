import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DetectPage from './pages/DetectPage';

function App() {
  return (
    <Router>
      <div className="noise min-h-screen" style={{ background: 'radial-gradient(ellipse at top, #0d2b0d 0%, #0a1a0a 60%)' }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/detect" element={<DetectPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
