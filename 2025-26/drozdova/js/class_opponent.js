class c_opponent extends c0 {
    f1() {
        // Двигаем бабочку медленнее
        this.вперед(1.2);
        
        // Пархание (анимация крыльев)
        this.animateFlap();
        
        // Изменяем направление плавно
        if (Math.random() < 0.03) {
            this.alpha += Math.random() * 60 - 30;
        }
        
        // Ограничиваем зону полета (летают ниже)
        const minY = 150;  // Минимальная высота
        const maxY = window.innerHeight * 0.65;  // Максимальная высота (ниже)
        
        // Отскакиваем от границ
        if (this.x < 50) this.alpha = 0;
        if (this.x > window.innerWidth - 50) this.alpha = 180;
        
        // Ограничиваем вертикальное движение
        if (this.y < minY) {
            this.alpha = 90;
            this.y = minY + 10;
        }
        if (this.y > maxY) {
            this.alpha = -90;
            this.y = maxY - 10;
        }
    }
}