// Основная логика игры
class SvojaIgra {
    constructor(teams) {
        this.teams = teams;
        this.selectedCell = null;
        this.selectedQuestion = null;
        this.categories = GAME_DATA.categories;
        this.values = GAME_DATA.values;
        this.questions = GAME_DATA.questions;
        this.currentTeamIndex = 0;
        this.totalQuestions = this.categories.length * this.values.length;
        this.answeredQuestions = 0;
    }

    start() {
        this.renderRankingTable();
        this.generateBoard();
        this.setupEventListeners();
    }

    renderRankingTable() {
        const tbody = document.querySelector('#ranking-table tbody');
        tbody.innerHTML = '';

        // Сортировка
        const sortedTeams = [...this.teams].sort((a, b) => b.score - a.score);
        
        sortedTeams.forEach((team, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${team.name}</td>
                <td>${team.score}</td>
            `;
            tbody.appendChild(tr);
        });

        document.getElementById('current-team-name').textContent = 
            this.teams[this.currentTeamIndex].name;
    }

    generateBoard() {
        const tbody = document.querySelector('#game-board tbody');
        tbody.innerHTML = '';
        
        this.values.forEach(value => {
            const row = document.createElement('tr');
            this.categories.forEach(category => {
                const cell = document.createElement('td');
                cell.textContent = value;
                cell.dataset.category = category;
                cell.dataset.value = value;
                cell.addEventListener('click', (e) => this.handleCellClick(e));
                row.appendChild(cell);
            });
            tbody.appendChild(row);
        });
    }

    setupEventListeners() {
        document.getElementById('submit-answer').addEventListener('click', () => this.checkAnswer());
        document.getElementById('answer-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.checkAnswer();
        });
        document.getElementById('question-modal').addEventListener('click', (e) => {
            if (e.target === document.getElementById('question-modal')) {
                this.closeModal();
            }
        });
        document.getElementById('restart-game').addEventListener('click', () => {
            location.reload();
        });
    }

    handleCellClick(event) {
        const cell = event.target;
        if (cell.classList.contains('used')) return;
        
        const category = cell.dataset.category;
        const value = parseInt(cell.dataset.value);
        
        // Находим вопрос
        const categoryQuestions = this.questions[category];
        this.selectedQuestion = categoryQuestions.find(q => q.value === value);
        
        if (!this.selectedQuestion) return;
        
        const currentTeam = this.teams[this.currentTeamIndex];
        
        // Отображаем окно
        document.getElementById('modal-category').textContent = category;
        document.getElementById('modal-question').textContent = this.selectedQuestion.question;
        document.getElementById('answering-team-name').textContent = currentTeam.name;
        document.getElementById('question-modal').style.display = 'block';
        document.getElementById('answer-input').value = '';
        document.getElementById('answer-input').focus();
        
        this.selectedCell = cell;
    }

    checkAnswer() {
        const userAnswer = document.getElementById('answer-input').value.trim();
        const feedback = document.getElementById('feedback');
        const currentTeam = this.teams[this.currentTeamIndex];
        
        // Проверка ответов
        const correctAnswer = this.selectedQuestion.answer.toLowerCase().replace(/\s+/g, '');
        const userAnswerNormalized = userAnswer.toLowerCase().replace(/\s+/g, '');
        
        if (userAnswerNormalized === correctAnswer) {
            currentTeam.score += this.selectedQuestion.value;
            feedback.textContent = `Правильно! +${this.selectedQuestion.value} очков`;
            feedback.className = 'correct';
        } else {
            currentTeam.score -= this.selectedQuestion.value;
            feedback.textContent = `Неправильно. -${this.selectedQuestion.value} очков. Правильный ответ: ${this.selectedQuestion.answer}`;
            feedback.className = 'incorrect';
        }
        
        // Обновляем рейтинг
        this.renderRankingTable();
        
        // Отключ ячейку
        this.selectedCell.classList.add('used');
        
        // Увеличиваем счетчик 
        this.answeredQuestions++;
        
        // Переход к следующей команде
        this.currentTeamIndex = (this.currentTeamIndex + 1) % this.teams.length;
        
        // Проверка закончилась ли игра
        this.checkGameOver();
        
        // Скрываем окно через 2 секунды
        setTimeout(() => this.closeModal(), 2000);
    }

    checkGameOver() {
        if (this.answeredQuestions >= this.totalQuestions) {
            // Находим победителя
            const sortedTeams = [...this.teams].sort((a, b) => b.score - a.score);
            const maxScore = sortedTeams[0].score;
            const winners = sortedTeams.filter(team => team.score === maxScore);
            
            let winnerMessage;
            if (winners.length === 1) {
                winnerMessage = `Победила команда "${winners[0].name}" со счетом ${maxScore} очков!`;
            } else {
                const winnerNames = winners.map(team => `"${team.name}"`).join(', ');
                winnerMessage = `Победили команды: ${winnerNames} со счетом ${maxScore} очков!`;
            }
            
            document.getElementById('winner-message').textContent = winnerMessage;
            document.getElementById('game-end-modal').style.display = 'flex';
        }
    }

    closeModal() {
        document.getElementById('question-modal').style.display = 'none';
        document.getElementById('feedback').textContent = '';
        document.getElementById('feedback').className = '';
    }
}