class c_oppbullet extends c0{
    f1(){
        this.вперед(Math.round(150/this.w));
        if(this.x > window.innerWidth || this.x < 0 || this.y > window.innerHeight || this.y < 0)this.удалить_объект();
    }
}