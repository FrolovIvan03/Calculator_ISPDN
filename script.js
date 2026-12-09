<<<<<<< HEAD
const rules = {
  special: 2,
  common: 1,
  public: 0,
  threat1: 2,
  threat2: 1,
  threat3: 0,
  manySubjects: 2,
  someSubjects: 1,
  notEmployees: 1
};
"dfdfgdgf"
const calculateLevel = (category, threatType, subjects, employees) => {
  let score = rules[category] || 0;
  score += rules['threat' + threatType] || 0;

  if (subjects > 10000) score += rules.manySubjects;
  else if (subjects > 1000) score += rules.someSubjects;

  if (employees === 'no') score += rules.notEmployees;

  // Уровень защищённости: 1 — самый строгий, 4 — самый мягкий
  return Math.min(4, Math.max(1, 5 - score));
};

const getRequirementsAndMeasures = (level) => {
  const data = {
    1: {
      req: [
        'СЗИ от НСД',
        'Антивирусная защита',
        'Регистрация событий безопасности',
        'Контроль целостности',
        'Управление доступом'
      ],
      measures: [
        'Назначение ответственного за ПДн',
        'Политика обработки ПДн и модель угроз',
        'Инструктаж персонала',
        'Физическая защита помещений и носителей',
        'Регулярный аудит и контроль изменений'
      ]
    },
    2: {
      req: [
        'СЗИ от НСД базового уровня',
        'Антивирус',
        'Журналирование событий',
        'Базовые средства контроля доступа'
      ],
      measures: [
        'Инструкция по работе с ПДн',
        'Модель угроз и план защиты',
        'Ограничение доступа к носителям',
        'Резервное копирование'
      ]
    },
    3: {
      req: [
        'Контроль доступа',
        'Антивирус',
        'Журналы событий (базовый уровень)'
      ],
      measures: [
        'Перечень обрабатываемых ПДн',
        'Определение круга лиц с доступом',
        'Хранение носителей в запираемых шкафах'
      ]
    },
    4: {
      req: [
        'Минимальный контроль доступа',
        'Антивирус'
      ],
      measures: [
        'Локальные инструкции по ПДн',
        'Разграничение прав пользователей'
      ]
    }
  };
  return data[level];
};

document.getElementById('ispdn-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const category = form.elements['category'].value;
  const threatType = form.elements['threat-type'].value;
  const subjects = parseInt(form.elements['subjects'].value, 10);
  const employees = form.elements['employees'].value;

  const level = calculateLevel(category, threatType, subjects, employees);
  const { req, measures } = getRequirementsAndMeasures(level);

  document.getElementById('level').textContent = level;
  const reqList = document.getElementById('requirements');
  reqList.innerHTML = '';
  req.forEach(r => {
    const li = document.createElement('li');
    li.textContent = r;
    reqList.appendChild(li);
  });

  const measuresList = document.getElementById('measures');
  measuresList.innerHTML = '';
  measures.forEach(m => {
    const li = document.createElement('li');
    li.textContent = m;
    measuresList.appendChild(li);
  });

  document.getElementById('result').style.display = 'block';
});
=======
const rules = {
  special: 2,
  common: 1,
  public: 0,
  threat1: 2,
  threat2: 1,
  threat3: 0,
  manySubjects: 2,
  someSubjects: 1,
  notEmployees: 1
};

const calculateLevel = (category, threatType, subjects, employees) => {
  let score = rules[category] || 0;
  score += rules['threat' + threatType] || 0;

  if (subjects > 10000) score += rules.manySubjects;
  else if (subjects > 1000) score += rules.someSubjects;

  if (employees === 'no') score += rules.notEmployees;

  // Уровень защищённости: 1 — самый строгий, 4 — самый мягкий
  return Math.min(4, Math.max(1, 5 - score));
};

const getRequirementsAndMeasures = (level) => {
  const data = {
    1: {
      req: [
        'СЗИ от НСД',
        'Антивирусная защита',
        'Регистрация событий безопасности',
        'Контроль целостности',
        'Управление доступом'
      ],
      measures: [
        'Назначение ответственного за ПДн',
        'Политика обработки ПДн и модель угроз',
        'Инструктаж персонала',
        'Физическая защита помещений и носителей',
        'Регулярный аудит и контроль изменений'
      ]
    },
    2: {
      req: [
        'СЗИ от НСД базового уровня',
        'Антивирус',
        'Журналирование событий',
        'Базовые средства контроля доступа'
      ],
      measures: [
        'Инструкция по работе с ПДн',
        'Модель угроз и план защиты',
        'Ограничение доступа к носителям',
        'Резервное копирование'
      ]
    },
    3: {
      req: [
        'Контроль доступа',
        'Антивирус',
        'Журналы событий (базовый уровень)'
      ],
      measures: [
        'Перечень обрабатываемых ПДн',
        'Определение круга лиц с доступом',
        'Хранение носителей в запираемых шкафах'
      ]
    },
    4: {
      req: [
        'Минимальный контроль доступа',
        'Антивирус'
      ],
      measures: [
        'Локальные инструкции по ПДн',
        'Разграничение прав пользователей'
      ]
    }
  };
  return data[level];
};

document.getElementById('ispdn-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target;
  const category = form.elements['category'].value;
  const threatType = form.elements['threat-type'].value;
  const subjects = parseInt(form.elements['subjects'].value, 10);
  const employees = form.elements['employees'].value;

  const level = calculateLevel(category, threatType, subjects, employees);
  const { req, measures } = getRequirementsAndMeasures(level);

  document.getElementById('level').textContent = level;
  const reqList = document.getElementById('requirements');
  reqList.innerHTML = '';
  req.forEach(r => {
    const li = document.createElement('li');
    li.textContent = r;
    reqList.appendChild(li);
  });

  const measuresList = document.getElementById('measures');
  measuresList.innerHTML = '';
  measures.forEach(m => {
    const li = document.createElement('li');
    li.textContent = m;
    measuresList.appendChild(li);
  });

  document.getElementById('result').style.display = 'block';
});
>>>>>>> c99c97839a2d91ff3156a92ed48f099bf853e9e7
