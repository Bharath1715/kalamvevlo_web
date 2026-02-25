import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MobileAppLauncher from './components/MobileAppLauncher';
import ForceHome from './pages/ForceHome';
import ForceServices from './pages/ForceServices';
import ForceWork from './pages/ForceWork';
import SecureContact from './pages/SecureContact';
import './App.css';

function App() {
  const isMobile = window.innerWidth <= 768;

  return (
    <Router>
      <div className="app-root">
        {!isMobile && <Navbar />}
        <Routes>
          <Route path="/" element={<MobileAppLauncher />} />
          <Route path="/home" element={<ForceHome />} />
          <Route path="/services" element={<ForceServices />} />
          <Route path="/portfolio" element={<ForceWork />} />
          <Route path="/contact" element={<SecureContact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
