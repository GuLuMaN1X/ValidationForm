import { useState,useEffect} from "react";

function NewYearWishForm() {
  const [formData, setFormData] = useState({
    name: '',
    wish: '',
    email: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Валидация
  const validate = () => {
    const newErrors = {};

    // Имя: не пустое, только буквы
    if (!formData.name.trim()) {
      newErrors.name = 'Введи своё имя!';
    } else if (!/^[а-яА-ЯёЁ\s]+$/.test(formData.name)) {
      newErrors.name = 'Только русские буквы';
    }

    // Желание: минимум 10 символов, максимум 100
    if (formData.wish.length < 10) {
      newErrors.wish = 'Желание должно быть волшебным (от 10 символов) ✨';
    } else if (formData.wish.length > 100) {
      newErrors.wish = 'Эльфы не успеют прочитать такое длинное!';
    }

    // Email: стандартная валидация
    if (!formData.email) {
      newErrors.email = 'Эльфам нужен email для ответа!';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Введи настоящий email';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      // Тут можно запустить анимации
    }
  };

  // Добавь в компонент:
  useEffect(() => {
    const createSnowflake = () => {
      const snowflake = document.createElement('div');
      snowflake.className = 'snowflake';

      // Случайный размер
      const size = Math.random() * 5 + 3;
      snowflake.style.width = `${size}px`;
      snowflake.style.height = `${size}px`;

      // Случайная позиция
      snowflake.style.left = `${Math.random() * 100}%`;

      // Случайная скорость
      const duration = Math.random() * 3 + 2;
      snowflake.style.animationDuration = `${duration}s`;

      // Случайная задержка
      snowflake.style.animationDelay = `${Math.random() * 2}s`;

      const container = document.querySelector('.snow-animation');
      if (container) {
        container.appendChild(snowflake);

        // Удаляем снежинку после анимации
        setTimeout(() => {
          snowflake.remove();
        }, duration * 1000 + 2000);
      }
    };

    // Создаём снежинки каждые 100ms
    const interval = setInterval(createSnowflake, 100);

    return () => clearInterval(interval);
  }, []);

  // Рендер
  return (
    <div className="winter-container">
      <div className="snow-animation"></div>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="wish-form">
          <h2>🎄 Отправь желание эльфам 🎅</h2>

          <div className="input-group">
            <label>Твоё имя:</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Как к тебе обращаться?"
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-text">❄️ {errors.name}</span>}
          </div>

          <div className="input-group">
            <label>Твоё желание:</label>
            <textarea
              value={formData.wish}
              onChange={(e) => setFormData({ ...formData, wish: e.target.value })}
              placeholder="Опиши своё самое заветное желание..."
              maxLength={100}
              className={errors.wish ? 'error' : ''}
            />
            <div className="counter">
              {formData.wish.length}/100 символов
            </div>
            {errors.wish && <span className="error-text">✨ {errors.wish}</span>}
          </div>

          <div className="input-group">
            <label>Email для ответа эльфов:</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="elfs@northpole.com"
              className={errors.email ? 'error' : ''}
            />
            {errors.email && <span className="error-text">🧝 {errors.email}</span>}
          </div>

          <button type="submit" className="submit-btn">
            Отправить эльфам 🚀
          </button>
        </form>
      ) : (
        <div className="success-message">
          <h2>Ура, {formData.name}! 🎉</h2>
          <p>Твоё желание: "{formData.wish}"</p>
          <p>Уже летит к эльфам на Северный полюс! ✨</p>
          <p>Ответ придёт на: {formData.email}</p>
          <div className="snowman">⛄</div>
          <button onClick={() => setIsSubmitted(false)}>
            Отправить ещё одно желание
          </button>
          {/* Ёлочные шары */}
          <div className="ornament red"></div>
          <div className="ornament gold"></div>
          <div className="ornament blue"></div>

          {/* Блестящие звёзды */}
          <div style={{
            position: 'absolute',
            top: '50px',
            right: '30px',
            fontSize: '24px',
            animation: 'spin 4s linear infinite'
          }}>⭐</div>
        </div>
      )}
    </div>
  );
}

export default NewYearWishForm