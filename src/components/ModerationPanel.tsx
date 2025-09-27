import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { blockJob, unblockJob, deleteJob } from '../store/slices/adminSlice';
import { AdminJob } from '../types';
import { Modal, Button, Input, Select } from './ui';
import './ModerationPanel.css';

const ModerationPanel: React.FC = () => {
  const dispatch = useDispatch();
  const { jobs, isLoading } = useSelector((state: RootState) => state.admin);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [blockedFilter, setBlockedFilter] = useState<string>('all');
  const [editingJob, setEditingJob] = useState<AdminJob | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    deadline: '',
    location: '',
    urgency: 'medium' as 'low' | 'medium' | 'high',
    status: 'open' as 'open' | 'in_progress' | 'completed' | 'cancelled'
  });

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || job.status === statusFilter;
    const matchesBlocked = blockedFilter === 'all' || 
                          (blockedFilter === 'blocked' && job.isBlocked) ||
                          (blockedFilter === 'active' && !job.isBlocked);
    
    return matchesSearch && matchesStatus && matchesBlocked;
  });

  const handleBlockJob = (jobId: string) => {
    dispatch(blockJob(jobId));
  };

  const handleUnblockJob = (jobId: string) => {
    dispatch(unblockJob(jobId));
  };

  const handleDeleteJob = (jobId: string) => {
    if (window.confirm('Вы уверены, что хотите удалить это задание?')) {
      dispatch(deleteJob(jobId));
    }
  };

  const handleEditJob = (job: AdminJob) => {
    setEditingJob(job);
    setEditForm({
      title: job.title,
      description: job.description,
      category: job.category,
      price: job.price.toString(),
      deadline: job.deadline,
      location: job.location,
      urgency: job.urgency,
      status: job.status
    });
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingJob) {
      // Здесь должна быть логика сохранения изменений
      // В реальном приложении это будет API вызов
      console.log('Сохранение изменений:', { ...editingJob, ...editForm });
      setIsEditModalOpen(false);
      setEditingJob(null);
    }
  };

  const handleCancelEdit = () => {
    setIsEditModalOpen(false);
    setEditingJob(null);
    setEditForm({
      title: '',
      description: '',
      category: '',
      price: '',
      deadline: '',
      location: '',
      urgency: 'medium',
      status: 'open'
    });
  };

  const categories = [
    'IT и программирование',
    'Дизайн',
    'Маркетинг',
    'Копирайтинг',
    'Переводы',
    'Администрирование',
    'Консультации',
    'Другое'
  ];

  const urgencyOptions = [
    { value: 'low', label: 'Низкая' },
    { value: 'medium', label: 'Средняя' },
    { value: 'high', label: 'Высокая' }
  ];

  const statusOptions = [
    { value: 'open', label: 'Открыто' },
    { value: 'in_progress', label: 'В работе' },
    { value: 'completed', label: 'Завершено' },
    { value: 'cancelled', label: 'Отменено' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return '#4CAF50';
      case 'in_progress': return '#FF9800';
      case 'completed': return '#2196F3';
      case 'cancelled': return '#F44336';
      default: return '#666';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'open': return 'Открыто';
      case 'in_progress': return 'В работе';
      case 'completed': return 'Завершено';
      case 'cancelled': return 'Отменено';
      default: return status;
    }
  };

  if (isLoading) {
    return (
      <div className="moderation-panel">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="moderation-panel">
      <div className="panel-header">
        <h2>Модерация заданий</h2>
        <p>Управление заданиями и их статусом</p>
      </div>

      <div className="filters">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Поиск по названию или описанию..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Все статусы</option>
            <option value="open">Открытые</option>
            <option value="in_progress">В работе</option>
            <option value="completed">Завершенные</option>
            <option value="cancelled">Отмененные</option>
          </select>
        </div>

        <div className="filter-group">
          <select
            value={blockedFilter}
            onChange={(e) => setBlockedFilter(e.target.value)}
            className="filter-select"
          >
            <option value="all">Все задания</option>
            <option value="active">Активные</option>
            <option value="blocked">Заблокированные</option>
          </select>
        </div>
      </div>

      <div className="jobs-list">
        {filteredJobs.length === 0 ? (
          <div className="no-jobs">
            <p>Задания не найдены</p>
          </div>
        ) : (
          filteredJobs.map((job) => (
            <div key={job.id} className={`job-card ${job.isBlocked ? 'blocked' : ''}`}>
              <div className="job-header">
                <h3 className="job-title">{job.title}</h3>
                <div className="job-status">
                  <span 
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(job.status) }}
                  >
                    {getStatusText(job.status)}
                  </span>
                  {job.isBlocked && (
                    <span className="blocked-badge">Заблокировано</span>
                  )}
                </div>
              </div>

              <div className="job-content">
                <p className="job-description">{job.description}</p>
                
                <div className="job-details">
                  <div className="detail-item">
                    <span className="detail-label">Категория:</span>
                    <span className="detail-value">{job.category}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Цена:</span>
                    <span className="detail-value">{job.price.toLocaleString()} {job.currency}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Срок:</span>
                    <span className="detail-value">{new Date(job.deadline).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Клиент:</span>
                    <span className="detail-value">{job.clientName}</span>
                  </div>
                  {job.reportsCount > 0 && (
                    <div className="detail-item">
                      <span className="detail-label">Жалоб:</span>
                      <span className="detail-value reports-count">{job.reportsCount}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="job-actions">
                <button
                  onClick={() => handleEditJob(job)}
                  className="action-btn edit-btn"
                >
                  ✏️ Редактировать
                </button>
                
                {job.isBlocked ? (
                  <button
                    onClick={() => handleUnblockJob(job.id)}
                    className="action-btn unblock-btn"
                  >
                    Разблокировать
                  </button>
                ) : (
                  <button
                    onClick={() => handleBlockJob(job.id)}
                    className="action-btn block-btn"
                  >
                    Заблокировать
                  </button>
                )}
                
                <button
                  onClick={() => handleDeleteJob(job.id)}
                  className="action-btn delete-btn"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Модальное окно редактирования */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={handleCancelEdit}
        title="Редактировать задание"
        size="large"
      >
        <div className="edit-job-form">
          <div className="form-row">
            <Input
              label="Название задания"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              fullWidth
            />
          </div>

          <div className="form-row">
            <label className="form-label">Описание</label>
            <textarea
              className="form-textarea"
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              rows={4}
            />
          </div>

          <div className="form-row">
            <Select
              label="Категория"
              options={categories.map(cat => ({ value: cat, label: cat }))}
              value={editForm.category}
              onChange={(value) => setEditForm({ ...editForm, category: value as string })}
              fullWidth
            />
          </div>

          <div className="form-row">
            <Input
              label="Цена (RUB)"
              type="number"
              value={editForm.price}
              onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
            />
            <Input
              label="Местоположение"
              value={editForm.location}
              onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
            />
          </div>

          <div className="form-row">
            <Input
              label="Срок выполнения"
              type="date"
              value={editForm.deadline}
              onChange={(e) => setEditForm({ ...editForm, deadline: e.target.value })}
            />
            <Select
              label="Срочность"
              options={urgencyOptions}
              value={editForm.urgency}
              onChange={(value) => setEditForm({ ...editForm, urgency: value as 'low' | 'medium' | 'high' })}
            />
            <Select
              label="Статус"
              options={statusOptions}
              value={editForm.status}
              onChange={(value) => setEditForm({ ...editForm, status: value as 'open' | 'in_progress' | 'completed' | 'cancelled' })}
            />
          </div>

          <div className="form-actions">
            <Button
              variant="secondary"
              onClick={handleCancelEdit}
            >
              Отмена
            </Button>
            <Button
              variant="primary"
              onClick={handleSaveEdit}
            >
              Сохранить изменения
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ModerationPanel;
