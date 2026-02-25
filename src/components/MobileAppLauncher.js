import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Globe, Building2, Mail } from 'lucide-react';

const MobileAppLauncher = () => {
  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Update layout if window is resized
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const news = [
    "Zero-Day Vulnerability Found in Linux Kernel -- FEB 2026",
    "Global Ransomware Attacks Up 40% -- FEB 2026",
    "Kalamvevlo Secures Singapore Gov Network -- JAN 2026",
    "Intrusion Attempt Blocked: 192.168.1.105 -- LIVE"
  ];

  const styles = {
    container: {
      backgroundColor: '#000',
      height: '100vh',
      width: '100vw',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      color: 'white',
      fontFamily: 'sans-serif'
    },
    newsBg: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1,
      opacity: 0.1,
      pointerEvents: 'none',
      color: '#00FFD1',
      fontSize: '10px',
      fontFamily: 'monospace',
      padding: '20px',
      lineHeight: '2'
    },
    centerStatus: {
      zIndex: 10,
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    },
    pulse: {
      width: '120px',
      height: '120px',
      border: '2px solid #00FFD1',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '20px',
      boxShadow: '0 0 20px rgba(0, 255, 209, 0.4)'
    },
    dock: {
      position: 'absolute',
      bottom: '0',
      width: '100%',
      backgroundColor: 'rgba(10, 10, 10, 0.95)',
      display: isMobile ? 'flex' : 'none', // HIDDEN ON DESKTOP
      justifyContent: 'space-around',
      padding: '20px 0 40px 0',
      borderTop: '1px solid #222',
      zIndex: 20
    },
    iconWrap: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      cursor: 'pointer'
    },
    iconBox: {
      width: '50px',
      height: '50px',
      border: '1px solid #00FFD1',
      borderRadius: '12px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: '8px',
      background: 'rgba(0, 255, 209, 0.05)'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.newsBg}>
        {Array(20).fill(news).flat().map((text, i) => (
          <div key={i}>{text}</div>
        ))}
      </div>

      <div style={styles.centerStatus}>
        <div style={styles.pulse}>
          <Shield size={50} color="#00FFD1" />
        </div>
        <h2 style={{ letterSpacing: '4px', margin: '10px 0 5px 0' }}>SYSTEM SECURE</h2>
        <small style={{ color: '#666', letterSpacing: '2px' }}>KALAMVEVLO OS v1.0</small>
        {!isMobile && (
           <p style={{marginTop: '20px', color: '#00FFD1', fontSize: '0.8rem', letterSpacing: '1px'}}>
             USE NAVIGATION BAR ABOVE TO ACCESS TERMINALS
           </p>
        )}
      </div>

      {/* This dock only shows if isMobile is true */}
      <div style={styles.dock}>
        <div style={styles.iconWrap} onClick={() => navigate('/home')}>
          <div style={styles.iconBox}><Shield size={24} color="#00FFD1" /></div>
          <span style={{ fontSize: '0.7rem', color: '#00FFD1' }}>Home</span>
        </div>
        <div style={styles.iconWrap} onClick={() => navigate('/services')}>
          <div style={styles.iconBox}><Globe size={24} color="#00FFD1" /></div>
          <span style={{ fontSize: '0.7rem', color: '#00FFD1' }}>Services</span>
        </div>
        <div style={styles.iconWrap} onClick={() => navigate('/portfolio')}>
          <div style={styles.iconBox}><Building2 size={24} color="#00FFD1" /></div>
          <span style={{ fontSize: '0.7rem', color: '#00FFD1' }}>Work</span>
        </div>
        <div style={styles.iconWrap} onClick={() => navigate('/contact')}>
          <div style={styles.iconBox}><Mail size={24} color="#00FFD1" /></div>
          <span style={{ fontSize: '0.7rem', color: '#00FFD1' }}>Contact</span>
        </div>
      </div>
    </div>
  );
};

export default MobileAppLauncher;
