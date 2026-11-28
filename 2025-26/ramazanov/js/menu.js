// МЕНЮ ВЫБОРА РЕЖИМА
function openModeMenu(){
    document.getElementById('mainMenu').hidden = true;
    document.getElementById('modeMenu').hidden = false;
}

// ОКНО С ИНСТРУКЦИЕЙ
function openInstructions(){
    document.getElementById('instructionsScreen').hidden = false;
    document.getElementById('mainMenu').hidden = true;

    const logo = document.getElementById('logo');
    logo.style.display = 'none';
}

// ВОЗВРАТ В ГЛАВНОЕ МЕНЮ
function back(){
    document.getElementById('modeMenu').hidden = true;
    document.getElementById('mainMenu').hidden = false;
    document.getElementById('instructionsScreen').hidden = true;

    const logo = document.getElementById('logo');
    logo.style.display = 'flex';
}

// ВОЗВРАТ В ГЛАВНОЕ МЕНЮ С ЭКРАНА С РЕЗУЛЬТАТАМИ
function goToMainMenu(){
    // убрать экран результатов
    const result   = document.getElementById ('resultScreen');
    if(result)   result.remove();

    // показать главное меню
    preloader.hidden = false;

    back()
}