class c_cloud extends c0 {
    constructor(count, время) {
        super(count, время);
        
        // Начнем с верхней части экрана
        this.x = Math.random() * window.innerWidth * 0.9;
        this.y = 0;
        
        // Мотивирующие послания
        this.messages = [
            "Ты молодец!", 
            "Не останавливайся, у тебя всё получится!", 
            "Осталось ещё немного",
            "Ты справляешься отлично!",
            "Продолжай, ты близок к завершению!"
        ];
        
        // Стиль в виде облака
        this.picture.innerHTML = '☁️';
        this.picture.classList.add('cloud');
    }
    
    f1() {
        // Падающее движение
        this.y += 1;
        
        // Удалить, если экран выключен
        if (this.y > window.innerHeight) {
            this.picture.remove();
            delete obj[this.picture.id];
        }
    }
    
    // Пользовательский обработчик щелчков
    showMessage() {
        let availableMessages = this.messages.filter(msg => !usedCloudMessages.has(msg));
        
        if (availableMessages.length > 0) {
            let randomMessage = availableMessages[Math.floor(Math.random() * availableMessages.length)];
            alert(randomMessage);
            usedCloudMessages.add(randomMessage);
        }
        
        this.picture.remove();
        delete obj[this.picture.id];
    }
}
