import React from 'react';
import { Mail, MapPin, Shield } from 'lucide-react';

const ContactPage = () => {
  // Inline styles to bypass all CSS caching issues
  const styles = {
    container: {
      backgroundColor: '#000',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '100px 20px',
      color: 'white',
      fontFamily: 'sans-serif'
    },
    card: {
      background: 'rgba(15, 15, 15, 0.95)',
      border: '1px solid rgba(0, 255, 209, 0.3)',
      borderRadius: '20px',
      padding: '40px',
      width: '100%',
      maxWidth: '600px',
      boxShadow: '0 0 40px rgba(0, 255, 209, 0.1)'
    },
    title: {
      color: '#00FFD1',
      textAlign: 'center',
      letterSpacing: '4px',
      textTransform: 'uppercase',
      marginBottom: '30px'
    },
    input: {
      width: '100%',
      background: '#0a0a0a',
      border: '1px solid #333',
      borderRadius: '8px',
      padding: '15px',
      color: 'white',
      marginBottom: '20px',
      display: 'block'
    },
    button: {
      width: '100%',
      background: '#00FFD1',
      color: 'black',
      border: 'none',
      padding: '18px',
      borderRadius: '8px',
      fontWeight: 'bold',
      textTransform: 'uppercase',
      cursor: 'pointer'
    },
    infoGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
      gap: '15px',
      width: '100%',
      maxWidth: '600px',
      marginTop: '20px'
    },
    infoBlock: {
      background: 'rgba(20, 20, 20, 0.8)',
      padding: '15px',
      borderRadius: '12px',
      textAlign: 'center',
      border: '1px solid #222'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Security Inquiry</h1>
      
      <div style={styles.card}>
        <form>
          <input style={styles.input} type="text" placeholder="Organization / Name" />
          <input style={styles.input} type="email" placeholder="Secure Email Address" />
          <textarea style={{...styles.input, height: '100px'}} placeholder="Describe your security requirements..." />
          <button style={styles.button} type="button">Initialize Secure Connection</button>
        </form>
      </div>

      <div style={styles.infoGrid}>
        <div style={styles.infoBlock}>
          <Mail size={18} color="#00FFD1" />
          <div style={{fontSize: '0.7rem', color: '#888', marginTop: '5px'}}>EMAIL</div>
          <div style={{fontSize: '0.8rem'}}>ops@kalamvevlo.com</div>
        </div>
        <div style={styles.infoBlock}>
          <MapPin size={18} color="#00FFD1" />
          <div style={{fontSize: '0.7rem', color: '#888', marginTop: '5px'}}>LOCATION</div>
          <div style={{fontSize: '0.8rem'}}>Singapore / Remote</div>
        </div>
        <div style={styles.infoBlock}>
          <Shield size={18} color="#00FFD1" />
          <div style={{fontSize: '0.7rem', color: '#888', marginTop: '5px'}}>STATUS</div>
          <div style={{fontSize: '0.8rem'}}>24/7 Deployment</div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
