class c_star extends c0 {
    constructor(count, время) {
        super(count, время);
        
        // Начинаем с верхней части экрана
        this.x = Math.random() * window.innerWidth * 0.9;
        this.y = 0;
        
        // Праздничные и вдохновляющие послания
        this.messages = [
            "С Новым Годом!", 
            "Пусть сбудутся мечты!", 
            "Радости в каждом дне",
            "Успехов во всех начинаниях!",
            "Новых свершений и открытий!"
        ]; 
        
        // Стиль как у звезды
        this.picture.innerHTML = '★';
        this.picture.classList.add('star');
    }
    
    f1() {
        // Падающее движение
        this.y += 2;
        
        // Удалить, если экран выключен
        if (this.y > window.innerHeight) {
            this.picture.remove();
            delete obj[this.picture.id];
        }
    }
    
    // Пользовательский обработчик щелчков
    showMessage() {
        let availableMessages = this.messages.filter(msg => !usedStarMessages.has(msg));
        
        if (availableMessages.length > 0) {
            let randomMessage = availableMessages[Math.floor(Math.random() * availableMessages.length)];
            alert(randomMessage);
            usedStarMessages.add(randomMessage);
        }
        
        this.picture.remove();
        delete obj[this.picture.id];
    }
}