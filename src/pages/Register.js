import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import Input from '../components/Input';
import ButtonCustom from '../components/ButtonCustom';
import AnimatedView from '../components/AnimatedView';
import { FaArrowLeft } from 'react-icons/fa';
import './Register.css';
import InstallButton from '../components/InstallButton';

export default function Register() {
  const navigate = useNavigate();
  const { signUp } = useContext(AuthContext);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    password: '',
    hectares: '',
    tipoPessoa: '',
    documento: '',
    dataNascimento: ''
  });

  const updateForm = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step === 1) {
      if (!formData.nome || !formData.email || !formData.password) {
        alert('Preencha todos os campos');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!formData.dataNascimento || !formData.tipoPessoa || !formData.documento || !formData.hectares) {
        alert('Preencha todos os campos');
        return;
      }
      handleRegister();
    }
  };

  const handleRegister = () => {
    signUp(formData);
  };

  return (
    <div 
      className="register-background"
      style={{
        backgroundImage: `url(${process.env.PUBLIC_URL}/assets/images/Fundo_cadastro.png)`
      }}
    >
      {/* Botão Voltar Flutuante */}
      <button 
        className="register-back-to-login"
        onClick={() => navigate('/login')}
        title="Voltar para login"
      >
        <FaArrowLeft size={20} />
        <span>Voltar</span>
      </button>

      <div className="register-overlay">
        <div className="register-container">
          {/* Header com Logo */}
          <AnimatedView animation="fadeInDown" delay={0}>
            <div className="register-header">
              <img 
                src={`${process.env.PUBLIC_URL}/assets/images/Logo.png`}
                alt="AgroTech Logo"
                className="register-logo"
              />
              <h2 className="register-subtitle">Junte-se a nós</h2>
              <h1 className="register-title">AgroTech</h1>
              <div className="register-decoration">
                <div className="register-line" />
              </div>
            </div>
          </AnimatedView>

          {/* Step Indicator */}
          <AnimatedView animation="fade" delay={0.2}>
            <div className="step-indicator">
              <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>
                <span>1</span>
              </div>
              <div className={`step-line ${step >= 2 ? 'active' : ''}`} />
              <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>
                <span>2</span>
              </div>
            </div>
          </AnimatedView>

          {/* Form Card */}
          <div className="register-card">
            <div className="register-card-blur">
              <div className="register-card-gradient" />

              {step === 1 ? (
                <>
                  <AnimatedView animation="slideUp" delay={0.3}>
                    <Input
                      label="Nome completo"
                      value={formData.nome}
                      onChange={(text) => updateForm('nome', text)}
                      icon="person-outline"
                    />
                  </AnimatedView>

                  <AnimatedView animation="slideUp" delay={0.4}>
                    <Input
                      label="Email"
                      value={formData.email}
                      onChange={(text) => updateForm('email', text)}
                      type="email"
                      icon="mail-outline"
                    />
                  </AnimatedView>

                  <AnimatedView animation="slideUp" delay={0.5}>
                    <Input
                      label="Senha"
                      secureTextEntry
                      value={formData.password}
                      onChange={(text) => updateForm('password', text)}
                      icon="lock-closed-outline"
                    />
                  </AnimatedView>
                </>
              ) : (
                <>
                  <AnimatedView animation="slideUp" delay={0.3}>
                    <Input
                      label="Data de nascimento"
                      value={formData.dataNascimento}
                      onChange={(text) => updateForm('dataNascimento', text)}
                      placeholder="AAAA-MM-DD"
                      icon="calendar-outline"
                    />
                  </AnimatedView>

                  <AnimatedView animation="slideUp" delay={0.4}>
                    <select
                      className="register-select"
                      value={formData.tipoPessoa}
                      onChange={(e) => updateForm('tipoPessoa', e.target.value)}
                    >
                      <option value="">Tipo de pessoa</option>
                      <option value="CPF">CPF (Pessoa Física)</option>
                      <option value="PJ">CNPJ (Pessoa Jurídica)</option>
                    </select>
                  </AnimatedView>

                  <AnimatedView animation="slideUp" delay={0.5}>
                    <Input
                      label={formData.tipoPessoa === "PJ" ? "CNPJ" : "CPF"}
                      value={formData.documento}
                      onChange={(text) => updateForm('documento', text)}
                      icon={formData.tipoPessoa === "PJ" ? "document-text-outline" : "id-card-outline"}
                    />
                  </AnimatedView>

                  <AnimatedView animation="slideUp" delay={0.6}>
                    <select
                      className="register-select"
                      value={formData.hectares}
                      onChange={(e) => updateForm('hectares', e.target.value)}
                    >
                      <option value="">Tamanho da propriedade</option>
                      <option value="1-5">1 - 5 hectares</option>
                      <option value="6-15">6 - 15 hectares</option>
                      <option value="16-25">16 - 25 hectares</option>
                      <option value="26+">26+ hectares</option>
                    </select>
                  </AnimatedView>
                </>
              )}

              <AnimatedView animation="spring" delay={0.7}>
                <ButtonCustom
                  title={step === 1 ? "PRÓXIMO" : "CRIAR CONTA"}
                  onClick={handleNext}
                  type="primary"
                  icon={step === 1 ? "arrow-forward" : "checkmark"}
                />
              </AnimatedView>

              {step === 2 && (
                <button 
                  onClick={() => setStep(1)}
                  className="register-back-button"
                >
                  ← Voltar para etapa anterior
                </button>
              )}
            </div>
          </div>

          {/* Footer */}
          <AnimatedView animation="fadeInUp" delay={0.8}>
            <div className="register-footer">
              <span className="register-footer-text">
                Já possui conta?{' '}
              </span>
              <button 
                className="register-login-button"
                onClick={() => navigate('/login')}
              >
                ENTRAR
              </button>
            </div>
          </AnimatedView>
        </div>
      </div>
      <InstallButton variant="banner" />
    </div>
  );
}