import React from 'react';
import Header from '../components/Header';
import './Home.css';

export default function Home() {
  // Você pode pegar o nome do usuário do contexto se quiser
  const userName = "Leonardo Carrilho Macedo"; // Idealmente viria do AuthContext

  return (
    <div className="home-container">
      <Header name={userName} />
      <div className="home-content">
        <h1>Bem-vindo à AgroTech</h1>
        <p>Sua plataforma de gestão agrícola</p>
        
        <div className="home-cards">
          <div className="card">
            <h3>Dashboard</h3>
            <p>Visualize suas estatísticas</p>
          </div>
          <div className="card">
            <h3>Propriedades</h3>
            <p>Gerencie suas terras</p>
          </div>
          <div className="card">
            <h3>Culturas</h3>
            <p>Acompanhe suas plantações</p>
          </div>
        </div>
      </div>
    </div>
  );
}