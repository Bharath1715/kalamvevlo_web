import React from 'react';
import { useNavigate } from 'react-router-dom';

const DesktopNav = () => {
  const navigate = useNavigate();
  return (
    <nav className="desktop-nav">
      <div className="nav-logo" onClick={() => navigate('/')}>KALAMVEVLO</div>
      <div className="nav-links">
        <span onClick={() => navigate('/home')}>Home</span>
        <span onClick={() => navigate('/services')}>Services</span>
        <span onClick={() => navigate('/about')}>About</span>
        <span onClick={() => navigate('/portfolio')}>Work</span>
        <button className="nav-cta" onClick={() => navigate('/contact')}>Get Quote</button>
      </div>
    </nav>
  );
};
export default DesktopNav;
