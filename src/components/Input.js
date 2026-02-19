import React, { useState } from 'react';
import { 
  FaEnvelope, 
  FaLock, 
  FaUser, 
  FaCalendar, 
  FaIdCard,
  FaFileAlt,
  FaEye,
  FaEyeSlash
} from 'react-icons/fa';
import './Input.css';

export default function Input({ 
  label, 
  value = '', 
  onChange, 
  type = 'text',
  secureTextEntry,
  icon,
  placeholder,
  ...props 
}) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const inputType = secureTextEntry 
    ? (showPassword ? 'text' : 'password')
    : type;

  const getIcon = () => {
    switch(icon) {
      case 'mail-outline': return <FaEnvelope />;
      case 'lock-closed-outline': return <FaLock />;
      case 'person-outline': return <FaUser />;
      case 'calendar-outline': return <FaCalendar />;
      case 'id-card-outline': return <FaIdCard />;
      case 'document-text-outline': return <FaFileAlt />;
      default: return null;
    }
  };

  const handleChange = (e) => {
    if (onChange) {
      onChange(e.target.value);
    }
  };

  // Verifica se o campo tem valor (removendo espaços em branco)
  const hasValue = value && value.toString().trim().length > 0;

  return (
    <div className="input-wrapper">
      <div className={`input-container ${isFocused ? 'focused' : ''}`}>
        {icon && (
          <div className={`input-icon ${isFocused ? 'focused' : ''}`}>
            {getIcon()}
          </div>
        )}

        <div className="input-field-container">
          <input
            type={inputType}
            value={value}
            onChange={handleChange}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className={`input-field ${icon ? 'with-icon' : ''}`}
            placeholder={isFocused ? placeholder : ''}
            {...props}
          />
          
          <label className={`input-label ${(isFocused || hasValue) ? 'focused' : ''}`}>
            {label}
          </label>

          {secureTextEntry && (
            <button 
              type="button"
              className="eye-button"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex="-1"
            >
              {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
            </button>
          )}
        </div>

        {isFocused && <div className="focus-line" />}
      </div>
    </div>
  );
}