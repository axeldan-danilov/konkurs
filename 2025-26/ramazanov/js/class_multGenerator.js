class c_multGeneration extends c0{
    getRandomNum(min, max) {
        min = Math.ceil(min); // Округляем минимум вверх
        max = Math.floor(max); // Округляем максимум вниз
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    f_multGeneration(){
        let a = this.getRandomNum(1, 10);
        let b = this.getRandomNum(1, 10);
        
        this.answer = a*b; // Сохраняем ответ
        
        return `${a} · ${b} = ?`
    }
}
