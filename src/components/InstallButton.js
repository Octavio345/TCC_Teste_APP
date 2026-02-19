import React, { useState, useEffect } from 'react';
import { FaDownload, FaMobile, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import './InstallButton.css';

export default function InstallButton({ variant = 'header' }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallButton, setShowInstallButton] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Verifica se já está instalado como PWA
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    if (isStandalone) return;

    // Detecta se o app pode ser instalado
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Mostra o botão/banner após um pequeno delay
      setTimeout(() => {
        setShowInstallButton(true);
        if (variant === 'banner') {
          setShowBanner(true);
        }
      }, 2000);
    });

    // Detecta quando o app foi instalado
    window.addEventListener('appinstalled', () => {
      setShowInstallButton(false);
      setShowBanner(false);
      setDeferredPrompt(null);
      console.log('App instalado com sucesso!');
    });

  }, [variant]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('Usuário aceitou instalar');
      setShowInstallButton(false);
      setShowBanner(false);
    }
    setDeferredPrompt(null);
  };

  const handleCloseBanner = () => {
    setShowBanner(false);
    // Guarda no localStorage para não mostrar novamente por um tempo
    localStorage.setItem('installBannerClosed', Date.now().toString());
  };

  // Não mostra se já foi fechado recentemente (7 dias)
  useEffect(() => {
    if (variant === 'banner') {
      const closedTime = localStorage.getItem('installBannerClosed');
      if (closedTime) {
        const daysSinceClosed = (Date.now() - parseInt(closedTime)) / (1000 * 60 * 60 * 24);
        if (daysSinceClosed < 7) {
          setShowBanner(false);
        }
      }
    }
  }, [variant]);

  // Banner flutuante (para telas de login)
  if (variant === 'banner' && showBanner) {
    return (
      <AnimatePresence>
        <motion.div 
          className="install-banner"
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
        >
          <button className="banner-close" onClick={handleCloseBanner}>
            <FaTimes />
          </button>
          <div className="banner-icon">
            <FaMobile />
          </div>
          <div className="banner-content">
            <h4>Instale o AgroTech</h4>
            <p>Tenha acesso rápido como um app nativo!</p>
          </div>
          <button className="banner-install" onClick={handleInstallClick}>
            <FaDownload /> Instalar
          </button>
        </motion.div>
      </AnimatePresence>
    );
  }

  // Botão minimalista (para header)
  if (variant === 'header' && showInstallButton) {
    return (
      <motion.button 
        className="header-install-button"
        onClick={handleInstallClick}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        title="Instalar aplicativo"
      >
        <FaDownload />
        <span>App</span>
      </motion.button>
    );
  }

  return null;
}