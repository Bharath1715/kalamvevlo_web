import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const MobileBackButton = () => {
  const navigate = useNavigate();

  const buttonStyle = {
    position: 'fixed',
    top: '25px',
    left: '20px',
    zIndex: 10000,
    background: 'rgba(0, 255, 209, 0.1)',
    border: '1px solid rgba(0, 255, 209, 0.5)',
    borderRadius: '10px',
    padding: '10px 15px',
    color: '#00FFD1',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    backdropFilter: 'blur(10px)',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  };

  return (
    <div style={buttonStyle} onClick={() => navigate('/')}>
      <ArrowLeft size={16} />
      <span>Return to OS</span>
    </div>
  );
};

export default MobileBackButton;
