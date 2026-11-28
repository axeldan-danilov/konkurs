const gameBoard = document.getElementById('gameBoard');
const resetButton = document.getElementById('reset');
const hintButton = document.getElementById('hint');
const scoreDisplay = document.getElementById('score');
const ratingDisplay = document.getElementById('rating');

const GRID_SIZE = 10; // Размер сетки 10x10
const BALL_TYPES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // Типы шаров

let score = 0;
let selectedBall = null;
let grid = [];
let shuffleCount = 0; // Счетчик перемешиваний

// Создание сетки с шарами
function createGrid() {
  grid = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => ({
      type: BALL_TYPES[Math.floor(Math.random() * BALL_TYPES.length)],
      special: false,
    }))
  );
}

// Отрисовка сетки
function renderGrid() {
  gameBoard.innerHTML = '';
  grid.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      if (cell.type !== null) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = cell.type;
        snowflake.dataset.row = rowIndex;
        snowflake.dataset.col = colIndex;
        snowflake.style.left = `${colIndex * 55}px`; // Расчет позиции X
        snowflake.style.top = `${rowIndex * 55}px`; // Расчет позиции Y
        snowflake.addEventListener('click', () => selectBall(snowflake));
        gameBoard.appendChild(snowflake);
      }
    });
  });
}

// Выбор шара
function selectBall(snowflake) {
  if (selectedBall === snowflake) {
    return; // Нельзя нажимать на один шар дважды
  }

  if (!selectedBall) {
    selectedBall = snowflake;
    snowflake.style.border = '2px solid yellow';
  } else {
    const row1 = parseInt(selectedBall.dataset.row);
    const col1 = parseInt(selectedBall.dataset.col);
    const row2 = parseInt(snowflake.dataset.row);
    const col2 = parseInt(snowflake.dataset.col);

    if (canConnect(row1, col1, row2, col2)) {
      connectBalls(row1, col1, row2, col2);
      selectedBall.style.border = '';
      selectedBall = null;
      checkGameStatus();
    } else {
      selectedBall.style.border = '';
      selectedBall = null;
    }
  }
}

// Проверка возможности соединения шаров
function canConnect(row1, col1, row2, col2) {
  const type1 = grid[row1][col1].type;
  const type2 = grid[row2][col2].type;
  return type1 === type2 && isPathClear(row1, col1, row2, col2);
}

// Проверка пути между шарами
function isPathClear(row1, col1, row2, col2) {
  // Простая проверка на прямой путь (без пересечений)
  if (row1 === row2) {
    const start = Math.min(col1, col2);
    const end = Math.max(col1, col2);
    for (let col = start + 1; col < end; col++) {
      if (grid[row1][col].type !== null) return false;
    }
    return true;
  }
  if (col1 === col2) {
    const start = Math.min(row1, row2);
    const end = Math.max(row1, row2);
    for (let row = start + 1; row < end; row++) {
      if (grid[row][col1].type !== null) return false;
    }
    return true;
  }
  return false;
}

// Соединение шаров
function connectBalls(row1, col1, row2, col2) {
  const type = grid[row1][col1].type;
  grid[row1][col1] = { type: null, special: false };
  grid[row2][col2] = { type: null, special: false };
  score += type * 10;
  scoreDisplay.textContent = `Счет: ${score}`;
  renderGrid();
}

// Проверка статуса игры
function checkGameStatus() {
  if (isGridEmpty()) {
    alert('Победа! Вы уничтожили все шары!');
    saveResult();
    resetGame();
    return;
  }

  if (!hasPossibleMoves() && shuffleCount < 3) {
    alert('Нет возможных ходов! Перемешиваем шары...');
    shuffleGrid();
  } else if (!hasPossibleMoves() && shuffleCount >= 3) {
    alert('Игра окончена! Нет возможных ходов.');
    saveResult();
    resetGame();
  }
}

// Проверка, пуста ли сетка
function isGridEmpty() {
  return grid.every(row => row.every(cell => cell.type === null));
}

// Проверка, есть ли возможные ходы
function hasPossibleMoves() {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col].type !== null) {
        // Проверяем соседей
        if (row > 0 && canConnect(row, col, row - 1, col)) return true;
        if (row < GRID_SIZE - 1 && canConnect(row, col, row + 1, col)) return true;
        if (col > 0 && canConnect(row, col, row, col - 1)) return true;
        if (col < GRID_SIZE - 1 && canConnect(row, col, row, col + 1)) return true;
      }
    }
  }
  return false;
}

// Перемешивание сетки с хаотичным движением шаров
function shuffleGrid() {
  if (shuffleCount >= 3) {
    alert('Перемешивание больше невозможно!');
    return;
  }

  shuffleCount++;

  const balls = [];
  grid.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      if (cell.type !== null) {
        balls.push({ row: rowIndex, col: colIndex, type: cell.type });
      }
    });
  });

  // Перемешиваем шары
  balls.sort(() => Math.random() - 0.5);

  // Возвращаем шары на сетку
  grid = Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => ({ type: null, special: false }))
  );

  balls.forEach(({ row, col, type }, index) => {
    const newRow = Math.floor(Math.random() * GRID_SIZE); // Случайная строка
    const newCol = Math.floor(Math.random() * GRID_SIZE); // Случайный столбец
    grid[newRow][newCol] = { type, special: false };
  });

  // Анимация перемещения шаров
  const ballsElements = document.querySelectorAll('.snowflake');
  ballsElements.forEach((snowflake, index) => {
    const newRow = Math.floor(Math.random() * GRID_SIZE);
    const newCol = Math.floor(Math.random() * GRID_SIZE);
    snowflake.style.transform = `translate(${newCol * 55}px, ${newRow * 55}px)`;
    snowflake.dataset.row = newRow;
    snowflake.dataset.col = newCol;
    snowflake.textContent = grid[newRow][newCol].type;
  });

  setTimeout(() => {
    renderGrid();
  }, 500);
}

// Подсказка: выделяет один правильный ход жёлтым цветом
function showHint() {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col].type !== null) {
        for (let row2 = 0; row2 < GRID_SIZE; row2++) {
          for (let col2 = 0; col2 < GRID_SIZE; col2++) {
            if (
              grid[row2][col2].type !== null &&
              canConnect(row, col, row2, col2) &&
              !(row === row2 && col === col2)
            ) {
              const snowflake1 = document.querySelector(
                `.snowflake[data-row="${row}"][data-col="${col}"]`
              );
              const snowflake2 = document.querySelector(
                `.snowflake[data-row="${row2}"][data-col="${col2}"]`
              );
              snowflake1.classList.add('hint');
              snowflake2.classList.add('hint');
              return;
            }
          }
        }
      }
    }
  }
  alert('Нет возможных ходов!');
}

// Сброс игры
function resetGame() {
  score = 0;
  selectedBall = null;
  shuffleCount = 0; // Сбрасываем счетчик перемешиваний
  createGrid();
  renderGrid();
  scoreDisplay.textContent = `Счет: ${score}`;
}

// Сохранение результата
function saveResult() {
  const playerName = prompt('Введите ваше имя:');
  if (playerName) {
    const result = { name: playerName, score: score };
    const results = JSON.parse(localStorage.getItem('gameResults')) || [];
    results.push(result);
    localStorage.setItem('gameResults', JSON.stringify(results));
    displayRating();
  }
}

// Отображение рейтинга
function displayRating() {
  const results = JSON.parse(localStorage.getItem('gameResults')) || [];
  ratingDisplay.innerHTML = '<h2>Рейтинг</h2>'; // Заголовок рейтинга
  results.sort((a, b) => b.score - a.score); // Сортируем по убыванию очков
  results.forEach((result, index) => {
    const resultElement = document.createElement('div');
    resultElement.textContent = `${index + 1}. ${result.name}: ${result.score} баллов`;
    ratingDisplay.appendChild(resultElement);
  });
}

// Инициализация игры
resetButton.addEventListener('click', resetGame);
hintButton.addEventListener('click', showHint);
createGrid();
renderGrid();
displayRating(); // Отображаем рейтинг при загрузке страницы
