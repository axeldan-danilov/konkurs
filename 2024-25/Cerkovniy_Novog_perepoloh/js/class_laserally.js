class c_laserally extends c0{
    f1(){
        this.вперед(50);
        if(this.x > window.innerWidth || this.x < 0 || this.y > window.innerHeight || this.y < 0)this.удалить_объект();
    }
}