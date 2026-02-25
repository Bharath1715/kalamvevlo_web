import React from 'react';

const ServicesPage = () => {
  const services = [
    { name: "Penetration Testing", desc: "Red-team simulations to find gaps." },
    { name: "Zero-Day Research", desc: "Bespoke discovery of new exploits." },
    { name: "Cloud Hardening", desc: "Securing AWS/Azure/GCP clusters." }
  ];

  const styles = {
    container: { backgroundColor: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '120px 20px', color: 'white', fontFamily: 'sans-serif' },
    card: { background: 'rgba(15, 15, 15, 0.95)', border: '1px solid rgba(0, 255, 209, 0.2)', borderRadius: '15px', padding: '25px', width: '100%', maxWidth: '700px', marginBottom: '15px' }
  };

  return (
    <div style={styles.container}>
      <h1 style={{ color: '#00FFD1', letterSpacing: '4px', marginBottom: '40px' }}>SERVICES</h1>
      {services.map((s, i) => (
        <div key={i} style={styles.card}>
          <h3 style={{ color: '#00FFD1', margin: '0 0 10px 0' }}>{s.name}</h3>
          <p style={{ color: '#888', margin: 0 }}>{s.desc}</p>
        </div>
      ))}
    </div>
  );
};
export default ServicesPage;
