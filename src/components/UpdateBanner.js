import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSyncAlt, FaTimes } from 'react-icons/fa';
import './UpdateBanner.css';

export default function UpdateBanner({ onClose, onUpdate }) {
  const [isVisible, setIsVisible] = useState(true);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleUpdate = () => {
    setIsVisible(false);
    onUpdate();
  };

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="update-banner"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <div className="update-content">
            <div className="update-icon">
              <FaSyncAlt className="spin" />
            </div>
            <div className="update-text">
              <h3>Nova versão disponível!</h3>
              <p>Atualize para aproveitar as melhorias</p>
              <small>Atualizando automaticamente em {countdown}s</small>
            </div>
            <div className="update-actions">
              <button 
                className="update-button"
                onClick={handleUpdate}
              >
                Atualizar agora
              </button>
              <button 
                className="close-button"
                onClick={handleClose}
              >
                <FaTimes />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}