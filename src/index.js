import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Registrar Service Worker para PWA
serviceWorkerRegistration.register({
  onUpdate: registration => {
    console.log('Nova versão disponível!');
    // Disparar evento para mostrar banner
    window.dispatchEvent(new CustomEvent('swUpdate', { detail: registration }));
  },
  onSuccess: registration => {
    console.log('Service Worker registrado com sucesso!');
  }
});