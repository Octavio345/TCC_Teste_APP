import React, { useContext } from 'react';
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import { AuthContext } from '../context/AuthContext';
import InstallButton from './InstallButton';
import './Header.css';

export default function Header({ name }) {
  const { signOut } = useContext(AuthContext);

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Erro ao sair:', error);
    }
  };

  return (
    <header className="header-container">
      <div className="header-content">
        <div className="user-info">
          <span className="user-name">{name}</span>
        </div>
        
        <div className="header-actions">
          {/* Botão de instalar no header */}
          <InstallButton variant="header" />

          <button className="user-button">
            <FaUserCircle size={40} color="#FFD700" />
          </button>
          
          <button 
            className="logout-button" 
            onClick={handleLogout}
            title="Sair da conta"
          >
            <FaSignOutAlt size={24} color="#FFD700" />
          </button>
        </div>
      </div>
    </header>
  );
}