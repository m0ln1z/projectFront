import axios from './axiosConfig';

/**
 * Получить анкету текущего пользователя
 */
export async function getMyQuestionnaire() {
  const response = await axios.get('/questionnaire');
  return response.data;
}

/**
 * Создать / обновить анкету
 * (в зависимости от того, как настроен бэкенд — может быть PUT, PATCH, POST)
 */
export async function saveMyQuestionnaire(data) {
  // Предположим, POST создаёт новую, а PUT обновляет существующую
  const response = await axios.post('/questionnaire', data);
  return response.data;
}

/**
 * Получить все анкеты (только для админа)
 */
export async function getAllQuestionnaires() {
  const response = await axios.get('/admin/questionnaire');
  return response.data;
}

/**
 * Изменить статус анкеты (для админа)
 */
export async function updateQuestionnaireStatus(id, status) {
  const response = await axios.patch(`/admin/questionnaire/${id}`, { status });
  return response.data;
}