
const startMenu = document.getElementById("startMenu");
const pauseMenu = document.getElementById("pauseMenu");
const startBtn = document.getElementById("startBtn");
const resumeBtn = document.getElementById("resumeBtn");
const restartBtn = document.getElementById("restartBtn");

startBtn.addEventListener("click", () => {//начало игры
    startMenu.classList.remove("active");

    //массив всех изображений
    const dynamicGameAssets = [
        '../images/banner.png',
        '../images/bear_stop.gif',
        '../images/bear.gif',
        '../images/bear.png',
        '../images/block.png',
        '../images/block1.png',
        '../images/block2.png',
        '../images/default.png',
        '../images/door.png',
        '../images/fish.gif',
        '../images/fly.png',
        '../images/fon.jpg',
        '../images/fon.png',
        '../images/hp.gif',
        '../images/ice.png',
        '../images/ice1.png',
        '../images/opponent.gif',
        '../images/spawn.gif',
        '../images/thanks.gif',
        '../images/thanks1.png',
        '../images/wall.png'   
    ];
    // 4. Инициализация предзагрузчика
    GamePreloader.init(function() {
        // ЭТА ФУНКЦИЯ ВЫПОЛНИТСЯ ТОЛЬКО КОГДА ВСЕ КАРТИНКИ ЗАГРУЖЕНЫ В КЭШ        
        console.log("Все ресурсы загружены! Запускаем игру.");        
        // Вызовите здесь вашу основную функцию запуска игры.
        // Например: startGame(); или initLevel1();
        if (typeof f_preloader === 'function') {
            f_preloader();//загрузить уровень
        }
    }, dynamicGameAssets);
    
});

resumeBtn.addEventListener("click", () => {//продолжить
    pauseMenu.classList.remove("active");
    pause = false;
    drow();
});

restartBtn.addEventListener("click", () => {
    pauseMenu.classList.remove("active");
    scene1.innerHTML = '';
    obj = [];
    count = 0;
    hp = 3;//жизни
    all_bonus = 1;
    f_preloader();//загрузить уровень
});


document.addEventListener("keyup", function(e) {
    if (e.key === "Escape") {
        pause = !pause;
        if (pause) {
            pauseMenu.classList.add("active");
        } else {
            pauseMenu.classList.remove("active");
            drow();
        }
    }
});

