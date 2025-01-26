import React, { useState } from 'react';
import axios from 'axios';
import './QuestionnairePage.css'; // <-- Подключаем стили

function JobApplicationForm() {
  // Состояния для основных полей
  const [surname, setSurname] = useState('');
  const [name, setName] = useState('');
  const [middleName, setMiddleName] = useState('');

  const [changedNames, setChangedNames] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [citizenship, setCitizenship] = useState('');

  // Образование
  const [educationInfo, setEducationInfo] = useState('');

  // Трудовая деятельность (п.10)
  const [workExperience, setWorkExperience] = useState([
    { start: '', end: '', position: '', organization: '', location: '' },
  ]);

  // Близкие родственники (п.11)
  const [relatives, setRelatives] = useState([
    { relationship: '', fio: '', birthYearPlace: '', jobPosition: '', address: '' },
  ]);

  // Прочие поля
  const [foreignRelatives, setForeignRelatives] = useState(''); // п.12
  const [militaryInfo, setMilitaryInfo] = useState('');        // п.13
  const [homeAddress, setHomeAddress] = useState('');          // п.14
  const [passportInfo, setPassportInfo] = useState('');        // п.15
  const [additionalInfo, setAdditionalInfo] = useState('');    // п.16

  // Функции для добавления/обновления данных о работе
  const addWorkRow = () => {
    setWorkExperience(prev => [
      ...prev,
      { start: '', end: '', position: '', organization: '', location: '' },
    ]);
  };

  const handleWorkChange = (index, field, value) => {
    const updated = [...workExperience];
    updated[index][field] = value;
    setWorkExperience(updated);
  };

  // Функции для добавления/обновления данных о родственниках
  const addRelativeRow = () => {
    setRelatives(prev => [
      ...prev,
      { relationship: '', fio: '', birthYearPlace: '', jobPosition: '', address: '' },
    ]);
  };

  const handleRelativeChange = (index, field, value) => {
    const updated = [...relatives];
    updated[index][field] = value;
    setRelatives(updated);
  };

  // Отправка данных
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      surname,
      name,
      middleName,
      changedNames,
      birthDate,
      birthPlace,
      citizenship,
      educationInfo,
      workExperience,
      relatives,
      foreignRelatives,
      militaryInfo,
      homeAddress,
      passportInfo,
      additionalInfo
    };

    try {
      // Замените адрес 'http://example.com/api/job-application' на реальный API
      const response = await axios.post('http://example.com/api/job-application', formData);
      alert('Данные успешно отправлены!');
      console.log('response:', response.data);
    } catch (error) {
      console.error('Ошибка при отправке данных:', error);
      alert('Произошла ошибка при отправке данных.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="job-application-form">
      <h2>1. Личные данные</h2>
      <div>
        <label>Фамилия: </label>
        <input
          type="text"
          value={surname}
          onChange={(e) => setSurname(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Имя: </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label>Отчество: </label>
        <input
          type="text"
          value={middleName}
          onChange={(e) => setMiddleName(e.target.value)}
        />
      </div>
      <hr />

      <h2>2. Изменяли ли ФИО</h2>
      <textarea
        value={changedNames}
        onChange={(e) => setChangedNames(e.target.value)}
        placeholder="Если меняли ФИО, укажите старое и причину изменения..."
        rows={2}
      />

      <h2>3. Дата и место рождения</h2>
      <div>
        <label>Дата рождения: </label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
        />
      </div>
      <div>
        <label>Место рождения: </label>
        <input
          type="text"
          value={birthPlace}
          onChange={(e) => setBirthPlace(e.target.value)}
          placeholder="город/село, район, область, край, страна"
        />
      </div>

      <h2>4. Гражданство</h2>
      <input
        type="text"
        value={citizenship}
        onChange={(e) => setCitizenship(e.target.value)}
        placeholder="Ваше гражданство"
      />

      <h2>5, 6. Образование и учёная степень</h2>
      <textarea
        value={educationInfo}
        onChange={(e) => setEducationInfo(e.target.value)}
        placeholder="Когда и какие учебные заведения окончены, номера дипломов, специальность, квалификация, учёная степень..."
        rows={4}
      />

      <h2>8, 9. Судимости, заграничные поездки</h2>
      {/* Аналогично добавьте поля, если нужно */}

      <h2>10. Трудовая деятельность</h2>
      <table>
        <thead>
          <tr>
            <th>Месяц и год вступления</th>
            <th>Месяц и год ухода</th>
            <th>Должность с указанием учреждения</th>
            <th>Местонахождение учреждения</th>
          </tr>
        </thead>
        <tbody>
          {workExperience.map((item, index) => (
            <tr key={index}>
              <td>
                <input
                  type="text"
                  value={item.start}
                  onChange={(e) => handleWorkChange(index, 'start', e.target.value)}
                  placeholder="Напр. 01.2010"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={item.end}
                  onChange={(e) => handleWorkChange(index, 'end', e.target.value)}
                  placeholder="Напр. 06.2012"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={item.position}
                  onChange={(e) => handleWorkChange(index, 'position', e.target.value)}
                  placeholder="Должность"
                />
                <br />
                <input
                  type="text"
                  value={item.organization}
                  onChange={(e) => handleWorkChange(index, 'organization', e.target.value)}
                  placeholder="Организация"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={item.location}
                  onChange={(e) => handleWorkChange(index, 'location', e.target.value)}
                  placeholder="Адрес учреждения"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={addWorkRow}>
        + Добавить место работы
      </button>

      <h2>11. Близкие родственники</h2>
      <table>
        <thead>
          <tr>
            <th>Степень родства</th>
            <th>ФИО</th>
            <th>Год и место рождения</th>
            <th>Место работы, должность</th>
            <th>Адрес проживания</th>
          </tr>
        </thead>
        <tbody>
          {relatives.map((rel, index) => (
            <tr key={index}>
              <td>
                <input
                  type="text"
                  value={rel.relationship}
                  onChange={(e) => handleRelativeChange(index, 'relationship', e.target.value)}
                  placeholder="Степень родства"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={rel.fio}
                  onChange={(e) => handleRelativeChange(index, 'fio', e.target.value)}
                  placeholder="ФИО"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={rel.birthYearPlace}
                  onChange={(e) => handleRelativeChange(index, 'birthYearPlace', e.target.value)}
                  placeholder="Год и место рождения"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={rel.jobPosition}
                  onChange={(e) => handleRelativeChange(index, 'jobPosition', e.target.value)}
                  placeholder="Место работы, должность"
                />
              </td>
              <td>
                <input
                  type="text"
                  value={rel.address}
                  onChange={(e) => handleRelativeChange(index, 'address', e.target.value)}
                  placeholder="Адрес проживания"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={addRelativeRow}>
        + Добавить родственника
      </button>

      <h2>12. Родственники за границей</h2>
      <textarea
        value={foreignRelatives}
        onChange={(e) => setForeignRelatives(e.target.value)}
        rows={2}
        placeholder="Если есть родственники, постоянно проживающие за границей..."
      />

      <h2>13. Отношение к воинской обязанности</h2>
      <textarea
        value={militaryInfo}
        onChange={(e) => setMilitaryInfo(e.target.value)}
        rows={2}
        placeholder="Воинское звание, категория, приписное свидетельство и т.п."
      />

      <h2>14. Домашний адрес и телефон</h2>
      <input
        type="text"
        value={homeAddress}
        onChange={(e) => setHomeAddress(e.target.value)}
        placeholder="Адрес, телефон"
      />

      <h2>15. Паспортные данные</h2>
      <textarea
        value={passportInfo}
        onChange={(e) => setPassportInfo(e.target.value)}
        rows={2}
        placeholder="Серия, номер, кем и когда выдан"
      />

      <h2>16. Дополнительные сведения</h2>
      <textarea
        value={additionalInfo}
        onChange={(e) => setAdditionalInfo(e.target.value)}
        rows={4}
        placeholder="Государственные награды, выборные должности, любая другая информация..."
      />

      <br />
      <button type="submit">
        Отправить анкету
      </button>
    </form>
  );
}

export default JobApplicationForm;