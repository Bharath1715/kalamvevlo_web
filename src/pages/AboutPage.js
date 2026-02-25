import React from 'react';
import MobileBackButton from '../components/MobileBackButton';

const AboutPage = ({ isMobile }) => {
  return (
    <div className="page-container">
      {isMobile && <MobileBackButton />}
      
      <section className="about-hero">
        <h1 className="page-title" style={{color: '#00FFD1'}}>About Kalamvevlo</h1>
        <p className="experience-badge">5+ YEARS OF ELITE ETHICAL HACKING</p>
      </section>

      <section className="about-content">
        <div className="about-card">
          <h2>Our Legacy</h2>
          <p>
            For over half a decade, Kalamvevlo has been at the forefront of the cybersecurity landscape. 
            We specialize in zero-false-positive penetration testing, ensuring that your digital 
            infrastructure is not just compliant, but truly unhackable.
          </p>
        </div>

        <div className="about-card">
          <h2>Global Partnerships</h2>
          <p>We are trusted by world-class organizations and governments to protect their most sensitive assets:</p>
          <ul className="client-list">
            <li><strong>Vodafone</strong> (Telecom Infrastructure Security)</li>
            <li><strong>Fidelity Investments</strong> (Financial Systems Hardening)</li>
            <li><strong>Singapore Government</strong> (Public Sector Data Protection)</li>
            <li><strong>ABB & John Deere</strong> (Industrial IoT & Supply Chain Security)</li>
          </ul>
        </div>
        
        <div className="about-card" style={{borderLeft: '2px solid #00FFD1'}}>
          <h2>Our Mission</h2>
          <p>To provide "Total Security" through rigorous manual testing and emergent AI-driven threat intelligence.</p>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
