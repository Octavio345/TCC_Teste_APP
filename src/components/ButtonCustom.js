import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheck, FaSpinner } from 'react-icons/fa';
import './ButtonCustom.css';

export default function ButtonCustom({ 
  title, 
  onClick, 
  type = 'primary',
  icon,
  disabled,
  loading 
}) {
  const [isPressed, setIsPressed] = useState(false);

  const handleClick = (e) => {
    if (!disabled && !loading && onClick) {
      onClick(e);
    }
  };

  const getIcon = () => {
    if (loading) return <FaSpinner className="spinner" />;
    if (icon === 'arrow-forward') return <FaArrowRight />;
    if (icon === 'checkmark') return <FaCheck />;
    return null;
  };

  return (
    <motion.div
      className={`button-wrapper ${type}`}
      animate={{
        scale: isPressed ? 0.95 : 1,
      }}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      transition={{
        type: 'spring',
        damping: 15,
        stiffness: 150,
        mass: 0.5
      }}
    >
      <button
        className={`custom-button ${type} ${disabled ? 'disabled' : ''}`}
        onClick={handleClick}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        disabled={disabled || loading}
      >
        <span className="button-content">
          {getIcon() && <span className="button-icon">{getIcon()}</span>}
          <span className="button-text">
            {loading ? 'CARREGANDO...' : title}
          </span>
        </span>
        {type === 'primary' && <span className="button-shine" />}
      </button>
    </motion.div>
  );
}