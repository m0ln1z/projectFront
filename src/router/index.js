import React from 'react';
import { Routes, Route } from 'react-router-dom';

import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import QuestionnairePage from '../pages/QuestionnairePage';
import AdminPage from '../pages/AdminPage';
import NotFoundPage from '../pages/NotFoundPage';

import PrivateRoute from '../components/PrivateRoute';

function AppRouter() {
  return (
    <Routes>
      {/* Публичные роуты */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Приватные роуты (нужен JWT) */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <DashboardPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/questionnaire"
        element={
          <PrivateRoute>
            <QuestionnairePage />
          </PrivateRoute>
        }
      />

      {/* Приватный роут для админа */}
      <Route
        path="/admin"
        element={
          <PrivateRoute roles={['ADMIN']}>
            <AdminPage />
          </PrivateRoute>
        }
      />

      {/* Корневой путь - на выбор */}
      <Route path="/" element={<LoginPage />} />

      {/* Обработка несуществующих маршрутов */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRouter;