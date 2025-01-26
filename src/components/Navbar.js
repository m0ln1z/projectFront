import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // <-- Подключаем стили

function Navbar() {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setToken(savedToken);
      const savedRole = localStorage.getItem('role');
      setRole(savedRole);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      {token ? (
        <>
          <Link className="navbar-link" to="/dashboard">
            Личный кабинет
          </Link>
          <Link className="navbar-link" to="/questionnaire">
            Моя анкета
          </Link>
          {role === 'ADMIN' && (
            <Link className="navbar-link" to="/admin">
              Админка
            </Link>
          )}
          <button className="navbar-button" onClick={handleLogout}>
            Выйти
          </button>
        </>
      ) : (
        <>
          <Link className="navbar-link" to="/login">
            Вход
          </Link>
          <Link className="navbar-link" to="/register">
            Регистрация
          </Link>
        </>
      )}
    </nav>
  );
}

export default Navbar;