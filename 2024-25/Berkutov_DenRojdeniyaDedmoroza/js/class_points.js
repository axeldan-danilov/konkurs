class c_points extends c0{
    f1(){
        this.x += (window.innerWidth*0.9 - this.x)/20;
        this.y += (window.innerHeight*0.2 - this.y)/20;
        if(((window.innerWidth*0.9 - this.x)**2+(window.innerHeight*0.2 - this.y)**2)**0.5 <= 50) this.удалить_объект();
    }
}