import React from 'react';
import MobileBackButton from '../components/MobileBackButton';

const ForceHome = () => {
  const styles = {
    container: { backgroundColor: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '120px 20px', color: 'white', fontFamily: 'sans-serif' },
    card: { background: 'rgba(12, 12, 12, 0.98)', border: '1px solid rgba(0, 255, 209, 0.3)', borderRadius: '24px', padding: '40px', width: '100%', maxWidth: '750px', textAlign: 'center', boxShadow: '0 0 50px rgba(0,0,0,1)' },
    title: { color: '#00FFD1', letterSpacing: '6px', fontSize: '2.2rem', marginBottom: '20px', textTransform: 'uppercase', fontWeight: '900' }
  };

  return (
    <div style={styles.container}>
      <MobileBackButton />
      <div style={styles.card}>
        <h1 style={styles.title}>KALAMVEVLO OPS</h1>
        <p style={{ lineHeight: '1.8', color: '#ccc', fontSize: '1.1rem' }}>
          Elite-tier offensive security. Specialized in zero-day discovery.
        </p>
      </div>
    </div>
  );
};
export default ForceHome;
