import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext';
import Input from '../components/Input';
import ButtonCustom from '../components/ButtonCustom';
import AnimatedView from '../components/AnimatedView';
import { FaFacebook, FaGoogle, FaTwitter, FaArrowLeft } from 'react-icons/fa';
import './Login.css';
import InstallButton from '../components/InstallButton';

export default function Login() {
  const navigate = useNavigate();
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleLogin = () => {
    if (email && password) {
      signIn(email, password);
    } else {
      alert('Preencha todos os campos');
    }
  };

  return (
    <div 
      className="login-background"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/assets/images/Fundo_login.png)`
      }}
    >
      {/* Botão Voltar para Intro */}
      <button 
        className="login-back-to-intro"
        onClick={() => navigate('/')}
        title="Voltar para início"
      >
        <FaArrowLeft size={20} />
        <span>Voltar</span>
      </button>

      <div className="login-overlay">
        <div className="login-container">
          {/* Logo Animado */}
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="logo-container"
          >
            <div className="logo-blur">
              <div className="logo-wrapper">
                <img 
                  src={`${process.env.PUBLIC_URL}/assets/images/Logo.png`}
                  alt="AgroTech Logo"
                  className="logo-image"
                />
              </div>
              <h1 className="logo-text">AgroTech</h1>
              <div className="logo-decoration">
                <div className="logo-line" />
              </div>
            </div>
          </motion.div>

          {/* Card de Login */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="login-card"
          >
            <div className="card-blur">
              <div className="card-gradient" />

              <h2 className="welcome-text">Bem-vindo de volta!</h2>
              <p className="subtitle">Faça login para continuar</p>

              <div className="form-container">
                <AnimatedView animation="slideUp" delay={0.4}>
                  <Input
                    label="Email"
                    value={email}
                    onChange={setEmail}
                    type="email"
                    icon="mail-outline"
                  />
                </AnimatedView>

                <AnimatedView animation="slideUp" delay={0.5}>
                  <Input
                    label="Senha"
                    secureTextEntry
                    value={password}
                    onChange={setPassword}
                    icon="lock-closed-outline"
                  />
                </AnimatedView>

                <AnimatedView animation="fade" delay={0.6}>
                  <div className="options-row">
                    <label className="remember-container">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="checkbox"
                      />
                      <span className="remember-text">Lembrar-me</span>
                    </label>

                    <button className="forgot-button" type="button">
                      Esqueceu a senha?
                    </button>
                  </div>
                </AnimatedView>

                <AnimatedView animation="spring" delay={0.7}>
                  <ButtonCustom
                    title="ENTRAR"
                    onClick={handleLogin}
                    type="primary"
                    icon="arrow-forward"
                  />
                </AnimatedView>
              </div>

              <div className="separator">
                <div className="separator-line" />
                <span className="separator-text">ou</span>
                <div className="separator-line" />
              </div>

              <div className="social-container">
                <button className="social-button" type="button">
                  <div className="social-gradient facebook">
                    <FaFacebook size={24} color="#FFF" />
                  </div>
                </button>

                <button className="social-button" type="button">
                  <div className="social-gradient google">
                    <FaGoogle size={24} color="#FFF" />
                  </div>
                </button>

                <button className="social-button" type="button">
                  <div className="social-gradient twitter">
                    <FaTwitter size={24} color="#FFF" />
                  </div>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="footer"
          >
            <span className="footer-text">
              Novo por aqui?{' '}
            </span>
            <button 
              className="register-button"
              onClick={() => navigate('/register')}
              type="button"
            >
              <span className="register-gradient">
                CRIAR CONTA
              </span>
            </button>
          </motion.div>
        </div>
      </div>
      <InstallButton variant="banner" />
    </div>
  );
}