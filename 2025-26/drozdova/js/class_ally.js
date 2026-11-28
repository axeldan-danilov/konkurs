class c_ally extends c0 {
    f1() {
        this.вперед(8);
        
        // Удаляем если вылетел за экран
        if (this.x < -100 || this.x > window.innerWidth + 100 || 
            this.y < -100 || this.y > window.innerHeight + 100) {
            this.удалить_объект();
        }
    }
}