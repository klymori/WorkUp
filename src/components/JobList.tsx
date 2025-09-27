import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState } from '../store';
import { Job } from '../types';
import './JobList.css';

interface JobListProps {
  onApply: (jobId: string) => void;
}

const JobList: React.FC<JobListProps> = ({ onApply }) => {
  const { list } = useSelector((state: RootState) => state.jobs);
  const navigate = useNavigate();

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return '#F44336';
      case 'medium': return '#FF9800';
      case 'low': return '#4CAF50';
      default: return '#666';
    }
  };

  const getUrgencyText = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'Высокая';
      case 'medium': return 'Средняя';
      case 'low': return 'Низкая';
      default: return urgency;
    }
  };

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleJobClick = (jobId: string) => {
    navigate(`/job/${jobId}`);
  };

  // if (isLoading) {
  //   return (
  //     <div className="job-list">
  //       <div className="loading">
  //         <div className="loading-spinner"></div>
  //         <p>Загрузка заданий...</p>
  //       </div>
  //     </div>
  //   );
  // }

  if (list.length === 0) {
    return (
      <div className="job-list">
        <div className="no-jobs">
          <div className="no-jobs-icon">📋</div>
          <h3>Задания не найдены</h3>
          <p>Попробуйте изменить параметры поиска или фильтры</p>
        </div>
      </div>
    );
  }

  return (
    <div className="job-list">
      <div className="job-list-header">
        <h2>Доступные задания</h2>
        <p>Найдено заданий: {list.length}</p>
      </div>

      <div className="jobs-grid">
        {list.map((job) => (
          <div key={job.id} className="job-card" onClick={() => handleJobClick(job.id)}>
            <div className="job-header">
              <h3 className="job-title">{job.title}</h3>
              <div className="job-meta">
                <span 
                  className="urgency-badge"
                  style={{ backgroundColor: getUrgencyColor(job.urgency) }}
                >
                  {getUrgencyText(job.urgency)}
                </span>
                <span className="job-date">{formatDate(job.createdAt)}</span>
              </div>
            </div>

            <div className="job-content">
              <p className="job-description">{job.description}</p>
              
              <div className="job-details">
                <div className="detail-row">
                  <span className="detail-label">Категория:</span>
                  <span className="detail-value">{job.category}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Цена:</span>
                  <span className="detail-value price">{formatPrice(job.price, job.currency)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Срок:</span>
                  <span className="detail-value">{formatDate(job.deadline)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Местоположение:</span>
                  <span className="detail-value">{job.location}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Клиент:</span>
                  <span className="detail-value">{job.clientName}</span>
                </div>
              </div>
            </div>

            <div className="job-actions">
              <button
                onClick={() => onApply(job.id)}
                className="apply-btn"
              >
                Откликнуться
              </button>
              <button className="save-btn">
                💾 Сохранить
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Пагинация удалена из JobsState */}
    </div>
  );
};

export default JobList;
