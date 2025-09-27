import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { logout } from '../store/slices/authSlice';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-text">WorkUp</span>
        </Link>
        
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            Главная
          </Link>
          
          {isAuthenticated && (
            <Link to="/profile" className="navbar-link">
              Профиль
            </Link>
          )}
          
          {isAuthenticated && (
            <Link to="/create-job" className="navbar-link">
              Создать задание
            </Link>
          )}
          
          {isAuthenticated && (
            <Link to="/chat" className="navbar-link">
              Чат
            </Link>
          )}
          
          {isAuthenticated && (user?.role === 'admin' || user?.email === 'admin@example.com') && (
            <Link to="/admin" className="navbar-link admin-link">
              Админ-панель
            </Link>
          )}
        </div>
        
        <div className="navbar-auth">
          {isAuthenticated ? (
            <div className="user-menu">
              <span className="user-name">Привет, {user?.name}!</span>
              <button onClick={handleLogout} className="logout-btn">
                Выйти
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="auth-btn login-btn">
                Вход
              </Link>
              <Link to="/register" className="auth-btn register-btn">
                Регистрация
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

