import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Если нужен реальный бэкенд, раскомментируйте
// import { login } from '../api/auth';
import './AuthPage.css'; 

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Заглушка, имитируем успешный вход
    localStorage.setItem('token', 'MOCK_TOKEN');
    localStorage.setItem('role', 'USER');
    navigate('/dashboard');
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">Вход</h2>
      <form className="auth-form" onSubmit={handleSubmit}>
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
          Войти
        </button>

        <div className="auth-link">
          <span>Нет аккаунта? </span>
          <a href="/register">Зарегистрируйтесь</a>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;