class c_opponent extends c0{
    f1(){
        this.вперед(7);
        if (this.y >= window.innerHeight) {
            attack += 1;
            this.удалить_объект();
            if (attack > 5){
                alert("Пропущено 5 шаров!");
                preloader.hidden=false;
            } 
        }
    }
}