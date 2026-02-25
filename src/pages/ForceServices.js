import React from 'react';
import MobileBackButton from '../components/MobileBackButton';

const ForceServices = () => {
  const services = [
    { title: "Penetration Testing", desc: "Full-scale red team simulations and vulnerability assessments." },
    { title: "Zero-Day Research", desc: "Private discovery of undisclosed vulnerabilities in core software." },
    { title: "Network Hardening", desc: "End-to-end encryption and infrastructure security deployment." }
  ];

  const styles = {
    container: { backgroundColor: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '120px 20px', color: 'white', fontFamily: 'sans-serif' },
    card: { background: 'rgba(12, 12, 12, 0.98)', border: '1px solid rgba(0, 255, 209, 0.2)', borderRadius: '20px', padding: '30px', width: '100%', maxWidth: '700px', marginBottom: '20px', borderLeft: '4px solid #00FFD1' }
  };

  return (
    <>
      <MobileBackButton />
      <div style={styles.container}>
        <h1 style={{ color: '#00FFD1', letterSpacing: '5px', marginBottom: '40px', fontWeight: '900' }}>SERVICES</h1>
        {services.map((s, i) => (
          <div key={i} style={styles.card}>
            <h3 style={{ color: '#00FFD1', margin: '0 0 10px 0' }}>{s.title}</h3>
            <p style={{ color: '#aaa', margin: 0, fontSize: '0.95rem' }}>{s.desc}</p>
          </div>
        ))}
      </div>
    </>
  );
};
export default ForceServices;
