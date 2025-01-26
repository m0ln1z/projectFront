import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Если нужен реальный бэкенд, раскомментируйте
// import { register } from '../api/auth';
import './AuthPage.css'; 

function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Заглушка, имитируем успешную регистрацию
    alert('Успешная регистрация! Теперь войдите в систему.');
    navigate('/login');
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">Регистрация</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-form-group">
          <label className="auth-label">Имя:</label>
          <input
            type="text"
            className="auth-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="auth-form-group">
          <label className="auth-label">Email:</label>
          <input
            type="email"
            className="auth-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="auth-form-group">
          <label className="auth-label">Пароль:</label>
          <input
            type="password"
            className="auth-input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="auth-button">
          Зарегистрироваться
        </button>

        <div className="auth-link">
          <span>Уже есть аккаунт? </span>
          <a href="/login">Войдите</a>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;