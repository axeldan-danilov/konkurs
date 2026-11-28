class LevelSystem {
    constructor() {
        this.levels = [];
        this.initLevels();
    }
    
    initLevels() {
        for (let i = 1; i <= 10; i++) {
            this.levels.push({
                level: i,
                scoreTarget: i * 100, 
                duration: 6000 + (i * 300), 
                enemySpeedMultiplier: 1 + (i * 0.1), 
                flyChance: 0.1 + (i * 0.03), 
                bonusChance: 0.02 + (i * 0.005), 
                enemySpawnRate: Math.max(40, 150 - (i * 10)), 
                description: `Уровень ${i}: Усиленные враги!`
            });
        }
    }
    
    getCurrentLevel() {
        return this.levels[window.level - 1] || this.levels[0];
    }
    
    velCompletion() {
        if (window.ball >= window.levelScoreTarget && window.level < window.maxLevels) {
            window.gameState = 'levelComplete';
            return true;
        }
        return false;
    }
    
    nextLevel() {
        if (window.level < window.maxLevels) {
            window.level++;
            window.levelScoreTarget = this.getCurrentLevel().scoreTarget;
            window.levelDuration = this.getCurrentLevel().duration;
            window.levelStartTime = window.time;
            window.gameState = 'playing';
            return true;
        }
        return false;
    }
}

window.levelSystem = new LevelSystem();