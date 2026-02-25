import React from 'react';

const HomePage = () => {
  const styles = {
    container: { backgroundColor: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '120px 20px', color: 'white', fontFamily: 'sans-serif', position: 'relative', overflow: 'hidden' },
    newsBg: { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, opacity: 0.1, pointerEvents: 'none', color: '#00FFD1', fontFamily: 'monospace', fontSize: '10px', overflow: 'hidden' },
    card: { background: 'rgba(15, 15, 15, 0.95)', border: '1px solid rgba(0, 255, 209, 0.3)', borderRadius: '24px', padding: '40px', width: '100%', maxWidth: '750px', zIndex: 10, textAlign: 'center', boxShadow: '0 0 40px rgba(0,0,0,1)' },
    title: { color: '#00FFD1', letterSpacing: '6px', fontSize: '2rem', marginBottom: '20px', textTransform: 'uppercase' },
    statBox: { flex: 1, padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '15px', border: '1px solid #222' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.newsBg}>
        {Array(50).fill("INTRUSION DETECTED --- FEB 2026 --- ORIGIN: UNKNOWN --- ").join(' ')}
      </div>
      
      <div style={styles.card}>
        <h1 style={styles.title}>KALAMVEVLO OPS</h1>
        <p style={{ lineHeight: '1.8', color: '#ccc', fontSize: '1.1rem' }}>
          Elite-tier offensive security. Specialized in zero-day discovery and infrastructure hardening for global organizations.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
          <div style={styles.statBox}>
            <div style={{ color: '#00FFD1', fontSize: '1.5rem', fontWeight: 'bold' }}>5+</div>
            <small style={{color:'#666'}}>YEARS EXP</small>
          </div>
          <div style={styles.statBox}>
            <div style={{ color: '#00FFD1', fontSize: '1.5rem', fontWeight: 'bold' }}>500+</div>
            <small style={{color:'#666'}}>AUDITS</small>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomePage;
