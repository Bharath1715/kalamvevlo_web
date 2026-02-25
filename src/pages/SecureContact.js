import React from 'react';
import MobileBackButton from '../components/MobileBackButton';
import { Mail, MapPin, Shield, Globe } from 'lucide-react';

const SecureContact = () => {
  const styles = {
    container: { backgroundColor: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '120px 20px', color: 'white', fontFamily: 'Inter, sans-serif' },
    content: { width: '100%', maxWidth: '700px' },
    title: { color: '#00FFD1', textAlign: 'center', letterSpacing: '6px', fontSize: '2.2rem', marginBottom: '40px', textTransform: 'uppercase', fontWeight: '900' },
    card: { background: 'rgba(12, 12, 12, 0.98)', border: '1px solid rgba(0, 255, 209, 0.3)', borderRadius: '24px', padding: '40px', boxShadow: '0 0 50px rgba(0,0,0,1)', marginBottom: '30px' },
    label: { color: '#00FFD1', fontSize: '0.7rem', letterSpacing: '2px', marginBottom: '8px', display: 'block', fontWeight: 'bold' },
    input: { width: '100%', background: '#050505', border: '1px solid #222', borderRadius: '12px', padding: '15px', color: 'white', marginBottom: '25px', fontSize: '1rem' },
    button: { width: '100%', background: '#00FFD1', color: 'black', border: 'none', padding: '20px', borderRadius: '12px', fontWeight: '900', textTransform: 'uppercase', cursor: 'pointer', letterSpacing: '1px' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' },
    infoBox: { background: 'rgba(255,255,255,0.02)', padding: '20px', borderRadius: '15px', borderLeft: '3px solid #00FFD1' }
  };

  return (
    <>
      <MobileBackButton />
      <div style={styles.container}>
        <div style={styles.content}>
          <h1 style={styles.title}>Secure Inquiry</h1>
          <div style={styles.card}>
            <form>
              <label style={styles.label}>CLIENT IDENTITY</label>
              <input style={styles.input} type="text" placeholder="Organization / Full Name" />
              <label style={styles.label}>SECURE EMAIL</label>
              <input style={styles.input} type="email" placeholder="admin@enterprise.com" />
              <label style={styles.label}>ENCRYPTED MESSAGE</label>
              <textarea style={{...styles.input, height: '120px'}} placeholder="Describe security requirements..." />
              <button style={styles.button} type="button">Initialize Secure Connection</button>
            </form>
          </div>
          <div style={styles.grid}>
            <div style={styles.infoBox}><Mail size={20} color="#00FFD1" /><div>ops@kalamvevlo.com</div></div>
            <div style={styles.infoBox}><MapPin size={20} color="#00FFD1" /><div>Singapore HQ</div></div>
          </div>
        </div>
      </div>
    </>
  );
};
export default SecureContact;
