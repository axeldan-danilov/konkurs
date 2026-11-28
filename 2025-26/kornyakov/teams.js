// Управление командами
class TeamsManager {
    constructor() {
        this.teams = [];
        this.currentTeamIndex = 0;
        this.setupEventListeners();
    }

    setupEventListeners() {
        document.getElementById('team-count').addEventListener('change', (e) => {
            this.updateTeamInputs(parseInt(e.target.value));
        });

        document.getElementById('start-game').addEventListener('click', () => {
            this.initializeTeams();
            this.startGame();
        });
    }

    updateTeamInputs(count) {
        const container = document.getElementById('team-names-container');
        container.innerHTML = '';

        for (let i = 1; i <= count; i++) {
            const div = document.createElement('div');
            div.className = 'team-input';
            div.innerHTML = `
                <label>Название команды ${i}:</label>
                <input type="text" class="team-name" value="Команда ${i}" maxlength="20">
            `;
            container.appendChild(div);
        }
    }

    initializeTeams() {
        const teamInputs = document.querySelectorAll('.team-name');
        this.teams = [];

        teamInputs.forEach((input, index) => {
            const name = input.value.trim() || `Команда ${index + 1}`;
            this.teams.push({
                id: index + 1,
                name: name,
                score: 0
            });
        });

        this.currentTeamIndex = 0;
    }

    startGame() {
        document.getElementById('setup-screen').style.display = 'none';
        document.getElementById('game-screen').style.display = 'block';
        
        // Инициализируем игру
        const game = new SvojaIgra(this.teams);
        game.start();
    }

    getCurrentTeam() {
        return this.teams[this.currentTeamIndex];
    }

    nextTeam() {
        this.currentTeamIndex = (this.currentTeamIndex + 1) % this.teams.length;
        return this.getCurrentTeam();
    }

    renderRankingTable() {
        const tbody = document.querySelector('#ranking-table tbody');
        tbody.innerHTML = '';

        // Сортир команды по очкам (по убыванию)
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
}
document.addEventListener('DOMContentLoaded', () => {
    new TeamsManager();
});