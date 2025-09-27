# Redux структура WorkUp

## Обзор

Redux store организован в соответствии с принципами Redux Toolkit и разделен на логические слайсы для управления различными аспектами приложения.

## Структура store

```
store/
├── index.ts                 # Конфигурация store
└── slices/
    ├── authSlice.ts         # Аутентификация
    ├── jobsSlice.ts         # Задания
    ├── chatSlice.ts         # Чаты
    ├── notificationsSlice.ts # Уведомления
    └── adminSlice.ts        # Админ-панель
```

## 1. Auth Slice (authSlice.ts)

**Состояние:**
```typescript
interface AuthState {
  user: User | null;           // Текущий пользователь
  isAuthenticated: boolean;    // Статус аутентификации
  isLoggingIn: boolean;        // Процесс входа
  isRegistering: boolean;      // Процесс регистрации
  error: string | null;        // Ошибки аутентификации
}
```

**Действия:**
- `loginStart()` - начало процесса входа
- `loginSuccess(user)` - успешный вход
- `loginFailure(error)` - ошибка входа
- `registerStart()` - начало регистрации
- `registerSuccess(user)` - успешная регистрация
- `registerFailure(error)` - ошибка регистрации
- `logout()` - выход из системы
- `clearError()` - очистка ошибок
- `updateUser(userData)` - обновление данных пользователя

## 2. Jobs Slice (jobsSlice.ts)

**Состояние:**
```typescript
interface JobsState {
  list: Job[];                                    // Список всех заданий
  selectedJob: Job | null;                        // Выбранное задание
  filters: JobFilters;                            // Фильтры поиска
  userJobs: Job[];                                // Задания пользователя
  createJobStatus: 'idle' | 'loading' | 'success' | 'error'; // Статус создания
  createJobError: string | null;                  // Ошибка создания задания
}
```

**Действия:**
- `setJobs(jobs)` - установка списка заданий
- `setSelectedJob(job)` - выбор задания
- `setFilters(filters)` - установка фильтров
- `updateFilter({key, value})` - обновление фильтра
- `setUserJobs(jobs)` - задания пользователя
- `addUserJob(job)` - добавление задания пользователя
- `updateUserJob(job)` - обновление задания пользователя
- `removeUserJob(id)` - удаление задания пользователя
- `createJobStart()` - начало создания задания
- `createJobSuccess(job)` - успешное создание
- `createJobFailure(error)` - ошибка создания
- `resetCreateJobStatus()` - сброс статуса создания

## 3. Chat Slice (chatSlice.ts)

**Состояние:**
```typescript
interface ChatState {
  conversations: Conversation[];    // Список бесед
  currentConversation: Conversation | null; // Текущая беседа
}
```

**Действия:**
- `setConversations(conversations)` - установка списка бесед
- `addConversation(conversation)` - добавление беседы
- `updateConversation(conversation)` - обновление беседы
- `setCurrentConversation(conversation)` - выбор текущей беседы

## 4. Notifications Slice (notificationsSlice.ts)

**Состояние:**
```typescript
interface NotificationsState {
  list: Notification[];  // Список уведомлений
}
```

**Действия:**
- `addNotification(notification)` - добавление уведомления
- `markAsRead(id)` - пометка как прочитанное
- `markAllAsRead()` - пометка всех как прочитанные
- `removeNotification(id)` - удаление уведомления
- `clearAllNotifications()` - очистка всех уведомлений
- `setNotifications(notifications)` - установка списка уведомлений

## 5. Admin Slice (adminSlice.ts)

**Состояние:**
```typescript
interface AdminState {
  users: AdminUser[];           // Пользователи для админки
  jobs: AdminJob[];             // Задания для админки
  reports: Report[];            // Жалобы и сообщения
  statistics: {                 // Статистика системы
    totalUsers: number;
    totalJobs: number;
    totalReports: number;
    activeUsers: number;
    completedJobs: number;
    blockedUsers: number;
    blockedJobs: number;
  };
  isLoading: boolean;           // Статус загрузки
  error: string | null;         // Ошибки
}
```

**Действия:**
- `setUsers(users)` - установка пользователей
- `setJobs(jobs)` - установка заданий
- `setReports(reports)` - установка жалоб
- `blockUser(id)` - блокировка пользователя
- `unblockUser(id)` - разблокировка пользователя
- `blockJob(id)` - блокировка задания
- `unblockJob(id)` - разблокировка задания
- `updateReportStatus({reportId, status, reviewedBy})` - обновление статуса жалобы
- `deleteJob(id)` - удаление задания
- `deleteUser(id)` - удаление пользователя

## Использование в компонентах

### Подключение к store

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { loginStart, loginSuccess } from '../store/slices/authSlice';

const MyComponent = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { list: jobs } = useSelector((state: RootState) => state.jobs);
  
  const handleLogin = () => {
    dispatch(loginStart());
    // Логика входа...
    dispatch(loginSuccess(userData));
  };
};
```

### Типизация

```typescript
// Типы для RootState автоматически генерируются
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Использование типизированных хуков
import { useDispatch, useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '../store';

const useAppDispatch = () => useDispatch<AppDispatch>();
const useAppSelector = <T>(selector: (state: RootState) => T) => useSelector(selector);
```

## Middleware

Store использует следующие middleware по умолчанию:
- `redux-thunk` - для асинхронных действий
- `redux-immutable-state-invariant` - для проверки мутаций (только в dev)
- `redux-logger` - для логирования (только в dev)

## DevTools

Redux DevTools Extension включен для отладки:
- Просмотр состояния
- Откат действий
- Временные точки
- Мониторинг производительности

## Лучшие практики

### 1. Структура слайсов
- Один слайс на домен
- Четкое разделение ответственности
- Минимальное дублирование состояния

### 2. Действия
- Используйте createSlice для автоматической генерации
- Называйте действия описательно
- Группируйте связанные действия

### 3. Селекторы
- Создавайте мемоизированные селекторы для сложных вычислений
- Используйте reselect для оптимизации

### 4. Асинхронные действия
- Используйте createAsyncThunk для API вызовов
- Обрабатывайте состояния загрузки и ошибок

## Примеры использования

### Создание задания

```typescript
const CreateJobComponent = () => {
  const dispatch = useDispatch();
  const { createJobStatus, createJobError } = useSelector((state: RootState) => state.jobs);
  
  const handleSubmit = async (jobData: JobFormData) => {
    dispatch(createJobStart());
    try {
      const newJob = await api.createJob(jobData);
      dispatch(createJobSuccess(newJob));
    } catch (error) {
      dispatch(createJobFailure(error.message));
    }
  };
};
```

### Фильтрация заданий

```typescript
const JobFilters = () => {
  const dispatch = useDispatch();
  const { filters } = useSelector((state: RootState) => state.jobs);
  
  const handleCategoryChange = (category: string) => {
    dispatch(updateFilter({ key: 'category', value: category }));
  };
};
```

### Управление уведомлениями

```typescript
const NotificationCenter = () => {
  const dispatch = useDispatch();
  const { list: notifications } = useSelector((state: RootState) => state.notifications);
  
  const handleMarkAsRead = (id: string) => {
    dispatch(markAsRead(id));
  };
};
```

## Миграция и обновления

При изменении структуры состояния:
1. Обновите типы в `types/index.ts`
2. Обновите соответствующие слайсы
3. Обновите компоненты, использующие измененные части состояния
4. Протестируйте все связанные функции

## Производительность

- Используйте `useSelector` с селекторами для подписки только на нужные части состояния
- Избегайте создания объектов в селекторах
- Используйте `useMemo` для сложных вычислений
- Рассмотрите использование `useCallback` для стабильных ссылок на функции
