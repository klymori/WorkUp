# UI Компоненты WorkUp

## Обзор

Набор переиспользуемых UI компонентов для приложения WorkUp, созданных в едином стиле с современным дизайном и полной адаптивностью.

## Компоненты

### 1. Button (Кнопка)

**Расположение**: `src/components/ui/Button.tsx`

**Варианты**:
- `primary` - основная кнопка (зеленый градиент)
- `secondary` - вторичная кнопка (серый)
- `outline` - контурная кнопка
- `ghost` - прозрачная кнопка
- `danger` - кнопка удаления (красная)

**Размеры**:
- `small` - маленькая
- `medium` - средняя (по умолчанию)
- `large` - большая

**Свойства**:
```typescript
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}
```

**Пример использования**:
```tsx
import { Button } from './components/ui';

<Button variant="primary" size="large" onClick={handleClick}>
  Нажми меня
</Button>
```

### 2. Input (Поле ввода)

**Расположение**: `src/components/ui/Input.tsx`

**Варианты**:
- `default` - стандартное поле
- `filled` - заполненное поле
- `outlined` - контурное поле

**Свойства**:
```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  variant?: 'default' | 'filled' | 'outlined';
}
```

**Пример использования**:
```tsx
<Input
  label="Email"
  placeholder="Введите email"
  error={errors.email}
  helperText="Мы не передаем email третьим лицам"
  leftIcon={<EmailIcon />}
/>
```

### 3. Select (Выпадающий список)

**Расположение**: `src/components/ui/Select.tsx`

**Свойства**:
```typescript
interface SelectProps {
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
  fullWidth?: boolean;
  variant?: 'default' | 'filled' | 'outlined';
  onChange?: (value: string | number) => void;
}

interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}
```

**Пример использования**:
```tsx
<Select
  label="Категория"
  options={[
    { value: 'it', label: 'IT и программирование' },
    { value: 'design', label: 'Дизайн' },
    { value: 'marketing', label: 'Маркетинг' }
  ]}
  placeholder="Выберите категорию"
  onChange={handleCategoryChange}
/>
```

### 4. Checkbox (Чекбокс)

**Расположение**: `src/components/ui/Checkbox.tsx`

**Размеры**:
- `small` - маленький
- `medium` - средний (по умолчанию)
- `large` - большой

**Свойства**:
```typescript
interface CheckboxProps {
  label?: string;
  error?: string;
  helperText?: string;
  fullWidth?: boolean;
  size?: 'small' | 'medium' | 'large';
  variant?: 'default' | 'filled';
  onChange?: (checked: boolean) => void;
}
```

**Пример использования**:
```tsx
<Checkbox
  label="Согласен с условиями использования"
  onChange={handleAgreementChange}
/>
```

### 5. Modal (Модальное окно)

**Расположение**: `src/components/ui/Modal.tsx`

**Размеры**:
- `small` - 400px
- `medium` - 600px (по умолчанию)
- `large` - 800px
- `fullscreen` - на весь экран

**Свойства**:
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'small' | 'medium' | 'large' | 'fullscreen';
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}
```

**Пример использования**:
```tsx
<Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Подтверждение"
  size="medium"
>
  <p>Вы уверены, что хотите удалить этот элемент?</p>
  <Button onClick={handleDelete}>Удалить</Button>
</Modal>
```

### 6. Loader (Индикатор загрузки)

**Расположение**: `src/components/ui/Loader.tsx`

**Варианты анимации**:
- `spinner` - вращающийся круг (по умолчанию)
- `dots` - прыгающие точки
- `pulse` - пульсирующий круг
- `bars` - анимированные полоски

**Размеры**:
- `small` - маленький
- `medium` - средний (по умолчанию)
- `large` - большой

**Свойства**:
```typescript
interface LoaderProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'spinner' | 'dots' | 'pulse' | 'bars';
  color?: 'primary' | 'secondary' | 'white';
  text?: string;
  fullScreen?: boolean;
  className?: string;
}
```

**Пример использования**:
```tsx
<Loader
  variant="spinner"
  size="large"
  text="Загрузка данных..."
  fullScreen
/>
```

### 7. Notification (Уведомление)

**Расположение**: `src/components/ui/Notification.tsx`

**Типы**:
- `success` - успех (зеленый)
- `error` - ошибка (красный)
- `warning` - предупреждение (оранжевый)
- `info` - информация (синий)

**Позиции**:
- `top-right` - верхний правый угол (по умолчанию)
- `top-left` - верхний левый угол
- `bottom-right` - нижний правый угол
- `bottom-left` - нижний левый угол
- `top-center` - верхний центр
- `bottom-center` - нижний центр

**Свойства**:
```typescript
interface NotificationProps {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
  onClose: (id: string) => void;
  showCloseButton?: boolean;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
}
```

### 8. NotificationProvider (Провайдер уведомлений)

**Расположение**: `src/components/ui/NotificationProvider.tsx`

**Хук useNotifications**:
```typescript
const {
  notifications,
  addNotification,
  removeNotification,
  clearAllNotifications
} = useNotifications();
```

**Пример использования**:
```tsx
import { useNotifications } from './components/ui';

const MyComponent = () => {
  const { addNotification } = useNotifications();

  const handleSuccess = () => {
    addNotification({
      type: 'success',
      title: 'Успешно!',
      message: 'Данные сохранены',
      duration: 3000
    });
  };

  return <Button onClick={handleSuccess}>Сохранить</Button>;
};
```

## Стилизация

### Цветовая схема
- **Основной цвет**: #89F336 (зеленый)
- **Вторичный цвет**: #7AE02A (темно-зеленый)
- **Ошибка**: #F44336 (красный)
- **Предупреждение**: #FF9800 (оранжевый)
- **Информация**: #2196F3 (синий)

### Особенности
- **Адаптивность**: Все компоненты адаптивны для мобильных устройств
- **Анимации**: Плавные переходы и hover-эффекты
- **Доступность**: Поддержка клавиатуры и screen readers
- **Темы**: Поддержка темной темы (в планах)
- **Анимации**: Поддержка `prefers-reduced-motion`

## Использование

### Импорт компонентов
```tsx
import { Button, Input, Select, Modal, Loader, useNotifications } from './components/ui';
```

### Импорт стилей
Стили автоматически импортируются с компонентами.

### TypeScript
Все компоненты полностью типизированы и поддерживают автодополнение.

## Дополнительные компоненты

### FilterPanel
**Расположение**: `src/components/FilterPanel.tsx`
Панель фильтрации заданий с поиском, категориями, ценой и местоположением.

### JobList
**Расположение**: `src/components/JobList.tsx`
Список заданий с карточками, пагинацией и действиями.

### AdminDashboard
**Расположение**: `src/components/AdminDashboard.tsx`
Панель администратора со статистикой и графиками.

### ModerationPanel
**Расположение**: `src/components/ModerationPanel.tsx`
Панель модерации заданий с фильтрацией и управлением.

### UserManagement
**Расположение**: `src/components/UserManagement.tsx`
Управление пользователями с блокировкой и удалением.

### ReportsPanel
**Расположение**: `src/components/ReportsPanel.tsx`
Панель жалоб и сообщений с управлением статусами.

## Браузерная поддержка

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Лицензия

Все компоненты созданы для проекта WorkUp и доступны для использования в рамках проекта.
