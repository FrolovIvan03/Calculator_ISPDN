// ===== Данные: подтягиваются из rules.json =====

let RULES = null;

fetch('./rules.json')
  .then((r) => {
    if (!r.ok) throw new Error('rules.json недоступен');
    return r.json();
  })
  .then((data) => {
    RULES = data;
    showMeta();
  })
  .catch((err) => {
    console.error(err);
    alert('Ошибка: нормативные данные не загружены. Проверь, что rules.json лежит рядом с index.html');
  });

const showMeta = () => {
  const footer = document.getElementById('rules-meta');
  if (!footer) return;
  footer.innerHTML =
    'Расчёт выполняется в соответствии с: ' + RULES.meta.classificationSource +
    ' (классификация); ' + RULES.meta.requirementsSource +
    ' (требования); ' + RULES.meta.measuresSource +
    ' (меры защиты). Данные обновлены: ' + RULES.meta.updatedAt;
};

// ===== Расчёт уровня по правилам из rules.json =====

const getLevel = (category, threatType, subjects, employees) => {
  const ctx = {
    category,
    threatType,
    isStaff: employees === 'yes',
    over: subjects > 100000
  };

  for (const rule of RULES.classificationRules) {
    if (match(rule.conditions, ctx)) return rule;
  }

  // П. 12 ПП № 1119: во всех остальных случаях — 4-й уровень
  return {
    level: 4,
    basis: 'ПП № 1119, п. 12: во всех остальных случаях — 4-й уровень защищённости'
  };
};

const match = (conditions, ctx) => {
  for (const [key, value] of Object.entries(conditions)) {
    if (key.endsWith('Not')) {
      if (ctx[key.slice(0, -3)] === value) return false;
    } else if (ctx[key] !== value) {
      return false;
    }
  }
  return true;
};

// ===== Обработчик формы =====

document.getElementById('ispdn-form').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!RULES) {
    alert('Данные ещё загружаются, подожди секунду');
    return;
  }

  const form = e.target;
  const category = form.elements['category'].value;
  const threatType = form.elements['threat-type'].value;
  const subjects = parseInt(form.elements['subjects'].value, 10);
  const employees = form.elements['employees'].value;

  if (isNaN(subjects) || subjects < 0) {
    alert('Введите корректное количество субъектов');
    return;
  }

  const rule = getLevel(category, threatType, subjects, employees);

  // Цветной бейдж уровня
  const badge = document.getElementById('level-badge');
  badge.className = 'level-badge lv' + rule.level;
  document.getElementById('level').textContent = rule.level;

  document.getElementById('basis').textContent = 'Основание: ' + rule.basis;

  fillList('requirements', RULES.requirements[String(rule.level)]);
  fillList('measures', RULES.measures[String(rule.level)]);

  // Предупреждение об актуализации мер, если оно задано
  const note = document.getElementById('meta-note');
  if (RULES.meta.note) {
    note.textContent = 'Обратите внимание: ' + RULES.meta.note;
    note.hidden = false;
  } else {
    note.hidden = true;
  }

  const result = document.getElementById('result');
  result.hidden = false;
  result.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ===== Единая функция для списков =====

const fillList = (listId, items) => {
  const list = document.getElementById(listId);
  list.innerHTML = '';
  items.forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    list.appendChild(li);
  });
};
