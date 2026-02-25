import React from 'react';
import MobileBackButton from '../components/MobileBackButton';

const PortfolioPage = ({ isMobile }) => {
  const projects = [
    { client: "Vodafone", scope: "Core Network Audit", year: "2025", status: "SECURED" },
    { client: "Fidelity", scope: "FinTech App Pen-Test", year: "2025", status: "ENCRYPTED" },
    { client: "Singapore Gov", scope: "Infrastructure Hardening", year: "2026", status: "ACTIVE PROTECTION" },
    { client: "Private Sector", scope: "Zero-Day Discovery", year: "2024", status: "COMPLETE" }
  ];

  return (
    <div className="page-container">
      {isMobile && <MobileBackButton />}
      <h1 className="page-title">Mission History</h1>
      
      {projects.map((p, i) => (
        <div key={i} className="about-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ margin: '0 0 5px 0' }}>{p.client}</h3>
            <small style={{ color: '#888' }}>{p.scope}</small>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: '#00FFD1', fontSize: '0.7rem', fontWeight: 'bold' }}>{p.status}</div>
            <small style={{ color: '#444' }}>{p.year}</small>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PortfolioPage;
