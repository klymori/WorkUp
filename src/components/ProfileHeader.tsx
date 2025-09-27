import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import './ProfileHeader.css';

const ProfileHeader: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { userJobs } = useSelector((state: RootState) => state.jobs);

  if (!user) return null;

  // Подсчет статистики
  const completedJobs = userJobs.filter(job => job.status === 'completed').length;
  const totalEarnings = userJobs
    .filter(job => job.status === 'completed')
    .reduce((sum, job) => sum + job.price, 0);

  // Имитация рейтинга (в реальном приложении это будет приходить с сервера)
  const rating = 4.8;
  const reviewsCount = 127;

  const getRoleDisplayName = (role: string) => {
    return role === 'client' ? 'Работодатель' : 'Исполнитель';
  };

  const getRoleIcon = (role: string) => {
    return role === 'client' ? '👔' : '💼';
  };

  return (
    <div className="profile-header">
      <div className="profile-avatar">
        <div className="avatar-placeholder">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <button className="edit-avatar-btn">
          📷
        </button>
      </div>

      <div className="profile-info">
        <div className="profile-main">
          <h1 className="profile-name">{user.name}</h1>
          <div className="profile-role">
            <span className="role-icon">{getRoleIcon(user.role)}</span>
            <span className="role-text">{getRoleDisplayName(user.role)}</span>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-item">
            <div className="stat-value">{rating}</div>
            <div className="stat-label">
              <span className="rating-stars">⭐⭐⭐⭐⭐</span>
              <span className="rating-text">({reviewsCount} отзывов)</span>
            </div>
          </div>

          <div className="stat-item">
            <div className="stat-value">{completedJobs}</div>
            <div className="stat-label">Выполнено заданий</div>
          </div>

          {user.role === 'executor' && (
            <div className="stat-item">
              <div className="stat-value">
                {new Intl.NumberFormat('ru-RU', {
                  style: 'currency',
                  currency: 'RUB',
                  minimumFractionDigits: 0,
                }).format(totalEarnings)}
              </div>
              <div className="stat-label">Заработано</div>
            </div>
          )}
        </div>
      </div>

      <div className="profile-actions">
        <button className="action-btn primary">
          Редактировать профиль
        </button>
        <button className="action-btn secondary">
          Поделиться профилем
        </button>
      </div>
    </div>
  );
};

export default ProfileHeader;

