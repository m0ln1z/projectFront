import React, { useEffect, useState } from 'react';
import { getAllQuestionnaires, updateQuestionnaireStatus } from '../api/questionnaire';

function AdminPage() {
  const [questionnaires, setQuestionnaires] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await getAllQuestionnaires();
        setQuestionnaires(data);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateQuestionnaireStatus(id, newStatus);
      alert('Статус обновлён!');
      // Обновить список
      const data = await getAllQuestionnaires();
      setQuestionnaires(data);
    } catch (error) {
      console.error(error);
      alert('Ошибка при обновлении статуса.');
    }
  };

  return (
    <div>
      <h2>Админ-панель</h2>
      <p>Список всех анкет пользователей:</p>
      <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Фамилия</th>
            <th>Имя</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {questionnaires.map((q) => (
            <tr key={q.id}>
              <td>{q.id}</td>
              <td>{q.surname}</td>
              <td>{q.name}</td>
              <td>{q.status}</td>
              <td>
                <button onClick={() => handleStatusChange(q.id, 'APPROVED')}>
                  Подтвердить
                </button>
                <button onClick={() => handleStatusChange(q.id, 'REJECTED')}>
                  Отклонить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminPage;