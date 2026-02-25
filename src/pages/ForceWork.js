import React from 'react';
import MobileBackButton from '../components/MobileBackButton';

const ForceWork = () => {
  const projects = [
    { client: "Vodafone", scope: "Core Network Audit", status: "SECURED" },
    { client: "Fidelity", scope: "Financial Portal Pen-Test", status: "ENCRYPTED" },
    { client: "Singapore Gov", scope: "Infrastructure Defense", status: "ACTIVE" }
  ];

  return (
    <>
      <MobileBackButton />
      <div style={{ backgroundColor: '#000', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '120px 20px', color: 'white', fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#00FFD1', letterSpacing: '5px', marginBottom: '40px', fontWeight: '900' }}>MISSION HISTORY</h1>
        {projects.map((p, i) => (
          <div key={i} style={{ background: 'rgba(12, 12, 12, 0.98)', border: '1px solid #222', borderRadius: '15px', padding: '25px', width: '100%', maxWidth: '700px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{p.client}</div>
              <div style={{ fontSize: '0.8rem', color: '#666' }}>{p.scope}</div>
            </div>
            <div style={{ color: '#00FFD1', fontWeight: 'bold', fontSize: '0.7rem', border: '1px solid #00FFD1', padding: '5px 10px', borderRadius: '5px' }}>{p.status}</div>
          </div>
        ))}
      </div>
    </>
  );
};
export default ForceWork;
