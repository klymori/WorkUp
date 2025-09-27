import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">WorkUp</h3>
            <p className="footer-description">
              Платформа для поиска и размещения заданий. 
              Соединяем клиентов и исполнителей для решения любых задач.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Telegram">
                📱
              </a>
              <a href="#" className="social-link" aria-label="VKontakte">
                📘
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                📷
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-subtitle">Для клиентов</h4>
            <ul className="footer-links">
              <li><Link to="/create-job">Разместить задание</Link></li>
              <li><Link to="/how-it-works">Как это работает</Link></li>
              <li><Link to="/pricing">Тарифы</Link></li>
              <li><Link to="/support">Поддержка</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-subtitle">Для исполнителей</h4>
            <ul className="footer-links">
              <li><Link to="/jobs">Найти работу</Link></li>
              <li><Link to="/become-executor">Стать исполнителем</Link></li>
              <li><Link to="/tips">Советы исполнителям</Link></li>
              <li><Link to="/success-stories">Истории успеха</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-subtitle">О компании</h4>
            <ul className="footer-links">
              <li><Link to="/about">О нас</Link></li>
              <li><Link to="/careers">Карьера</Link></li>
              <li><Link to="/press">Пресса</Link></li>
              <li><Link to="/contact">Контакты</Link></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-subtitle">Правовая информация</h4>
            <ul className="footer-links">
              <li><Link to="/terms">Пользовательское соглашение</Link></li>
              <li><Link to="/privacy">Политика конфиденциальности</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/dispute">Решение споров</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © 2024 WorkUp. Все права защищены.
            </p>
            <div className="footer-bottom-links">
              <Link to="/sitemap">Карта сайта</Link>
              <Link to="/api">API</Link>
              <Link to="/status">Статус сервиса</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

