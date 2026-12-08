function addTestEnemies() {
    setInterval(() => {
        if (opponent.length < 5 && hero && hero.isActive) {
            createRandomOpponent();
        }
    }, 4000);
}

function superAttack() {
    if (!hero.isActive || hero.health < 30) return;
    
    opponent.forEach(opp => {
        if (opp.isActive && Math.abs(opp.x - hero.x) < 300) {
            opp.takeDamage(50);
        }
    });
    
    hero.takeDamage(15);
}

setInterval(() => {
    if (hero && hero.isActive) {
        console.log(`Герой: HP=${hero.health}, X=${Math.round(hero.x)}, Y=${Math.round(hero.y)}`);
        console.log(`Врагов: ${opponent.length}, Счет: ${score}`);
    }
}, 10000);

window.addEventListener('load', function() {
    setTimeout(addTestEnemies, 2000);
    
    document.addEventListener('keydown', function(event) {
        if (event.code === 'KeyF') {
            superAttack();
        }
    });
});

function healHero(amount) {
    if (hero && hero.isActive) {
        hero.health = Math.min(hero.maxHealth, hero.health + amount);
        hero.updateHealthBar();
    }
}

setInterval(() => {
    if (hero && hero.isActive && hero.health < hero.maxHealth) {
        healHero(10);
    }
}, 30000);