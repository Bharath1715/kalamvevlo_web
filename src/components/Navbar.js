import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const navStyle = {
    position: 'fixed', top: '20px', left: '50%', transform: 'translateX(-50%)',
    width: '90%', maxWidth: '1000px', height: '65px',
    background: 'rgba(10, 10, 10, 0.85)', backdropFilter: 'blur(15px)',
    border: '1px solid rgba(0, 255, 209, 0.2)', borderRadius: '18px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 30px', zIndex: 9999, color: 'white', fontFamily: 'sans-serif'
  };

  return (
    <nav style={navStyle}>
      <div style={{ color: '#00FFD1', fontWeight: '900', cursor: 'pointer', letterSpacing: '2px' }} onClick={() => navigate('/')}>KALAMVEVLO</div>
      <div style={{ display: 'flex', gap: '25px', fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: 'bold' }}>
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/home')}>Home</span>
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/services')}>Services</span>
        <span style={{ cursor: 'pointer' }} onClick={() => navigate('/contact')}>Contact</span>
      </div>
    </nav>
  );
};
export default Navbar;
