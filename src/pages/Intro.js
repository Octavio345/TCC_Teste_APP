import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Intro.css';

export default function Intro() {
  const navigate = useNavigate();

  return (
    <div 
      className="intro-background"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/assets/images/Fundo_intro.png)`
      }}
    >
      <div className="intro-overlay">
        <div className="intro-container">
          <div className="intro-content">
            <img 
              src={`${process.env.PUBLIC_URL}/assets/images/Logo.png`}
              alt="AgroVO Logo"
              className="intro-logo"
            />
            
            <button 
              className="intro-button"
              onClick={() => navigate('/login')}
            >
              Começar
            </button>
          </div>

          <button
            className="intro-link"
            onClick={() => navigate('/register')}
          >
            Criar conta
          </button>
        </div>
      </div>
    </div>
  );
}