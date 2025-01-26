import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './DashboardPage.css';

function DashboardPage() {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    // localStorage.setItem('name', 'Имя Пользователя');
    const savedName = localStorage.getItem('name');
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-title">Личный кабинет</h2>
      <p className="dashboard-welcome">Добро пожаловать, {userName || 'Гость'}!</p>
      <p>Здесь вы можете управлять своими анкетами и данными.</p>
      <p>Заполните или отредактируйте свою анкету, чтобы мы могли
        лучше понять вашу квалификацию.</p>

      <Link to="/questionnaire" className="dashboard-button">
        Моя анкета
      </Link>
    </div>
  );
}

export default DashboardPage;