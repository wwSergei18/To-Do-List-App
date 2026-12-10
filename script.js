// Находим нужные элементы на странице
const form = document.getElementById('form');
const input = document.getElementById('input');
const list = document.getElementById('list');
const empty = document.getElementById('empty');
const counter = document.getElementById('counter');
const clearBtn = document.getElementById('clear');

// Загружаем задачи из localStorage (если там пусто или ошибка — начинаем с пустого списка)
let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem('tasks')) || [];
} catch (e) {
  tasks = [];
}

// Сохраняем задачи в localStorage
function save() {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (e) {}
}

// Рисуем список задач заново
function render() {
  list.innerHTML = '';

  tasks.forEach(function (task) {
    const li = document.createElement('li');
    if (task.done) li.classList.add('done');

    // Галочка «выполнено»
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = task.done;
    check.addEventListener('change', function () {
      task.done = check.checked;
      save();
      render();
    });

    // Текст задачи (textContent защищает от вставки HTML)
    const text = document.createElement('span');
    text.textContent = task.text;

    // Кнопка удаления
    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = '×';
    del.setAttribute('aria-label', 'Удалить задачу');
    del.addEventListener('click', function () {
      tasks = tasks.filter(function (t) {
        return t.id !== task.id;
      });
      save();
      render();
    });

    li.append(check, text, del);
    list.append(li);
  });

  // Счётчик и служебные элементы
  const left = tasks.filter(function (t) {
    return !t.done;
  }).length;
  counter.textContent = 'Осталось: ' + left;
  empty.style.display = tasks.length ? 'none' : 'block';
  clearBtn.style.display = tasks.some(function (t) {
    return t.done;
  }) ? 'inline' : 'none';
}

// Добавление новой задачи
form.addEventListener('submit', function (e) {
  e.preventDefault(); // чтобы страница не перезагружалась
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ id: Date.now(), text: text, done: false });
  input.value = '';
  save();
  render();
});

// Удаление всех выполненных задач
clearBtn.addEventListener('click', function () {
  tasks = tasks.filter(function (t) {
    return !t.done;
  });
  save();
  render();
});

// Первый показ списка при загрузке страницы
render();