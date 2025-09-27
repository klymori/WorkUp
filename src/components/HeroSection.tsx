import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import './HeroSection.css';

const HeroSection: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Найди работу или размести задание
          </h1>
          <p className="hero-description">
            WorkUp - это платформа, где клиенты и исполнители встречаются для решения любых задач. 
            От простых поручений до сложных проектов.
          </p>
          <div className="hero-buttons">
            <Link to="/jobs" className="hero-btn primary-btn">
              Найти работу
            </Link>
            {isAuthenticated ? (
              <Link to="/create-job" className="hero-btn secondary-btn">
                Разместить задание
              </Link>
            ) : (
              <Link to="/register" className="hero-btn secondary-btn">
                Начать работу
              </Link>
            )}
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Активных заданий</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">500+</div>
            <div className="stat-label">Исполнителей</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">95%</div>
            <div className="stat-label">Успешных проектов</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

