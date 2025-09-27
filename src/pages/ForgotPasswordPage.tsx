import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearError } from '../store/slices/authSlice';
import { RootState } from '../store';
import './AuthPage.css';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  // Перенаправление если уже авторизован
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('Введите email');
      return;
    }

    if (!validateEmail(email)) {
      setError('Введите корректный email');
      return;
    }

    setIsLoading(true);
    setError(null);

    // Имитация отправки письма
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) {
      setError(null);
    }
  };

  if (isSubmitted) {
    return (
      <div className="auth-page">
        <div className="auth-container">
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <span className="logo-text">WorkUp</span>
            </Link>
            <h1>Письмо отправлено</h1>
            <p>Проверьте вашу почту</p>
          </div>

          <div className="success-message">
            <div className="success-icon">📧</div>
            <h3>Инструкции отправлены</h3>
            <p>
              Мы отправили инструкции по восстановлению пароля на адрес <strong>{email}</strong>
            </p>
            <p>
              Если письмо не пришло в течение 5 минут, проверьте папку "Спам" или 
              <button 
                onClick={() => setIsSubmitted(false)}
                className="resend-link"
              >
                попробуйте еще раз
              </button>
            </p>
          </div>

          <div className="auth-footer">
            <p>
              <Link to="/login">← Вернуться к входу</Link>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <Link to="/" className="auth-logo">
            <span className="logo-text">WorkUp</span>
          </Link>
          <h1>Восстановление пароля</h1>
          <p>Введите email для восстановления доступа</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="your@email.com"
              className={error ? 'error' : ''}
              disabled={isLoading}
            />
          </div>

          <button 
            type="submit" 
            className="auth-submit-btn"
            disabled={isLoading}
          >
            {isLoading ? 'Отправка...' : 'Отправить инструкции'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            <Link to="/login">← Вернуться к входу</Link>
          </p>
          <p>
            Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;

