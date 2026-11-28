class c_points extends c0{
    f1(){
        this.x += (window.innerWidth*0.9 - this.x)/20;
        this.y += (window.innerHeight*0.2 - this.y)/20;
        if(((window.innerWidth*0.9 - this.x)**2+(window.innerHeight*0.2 - this.y)**2)**0.5 <= 50) this.удалить_объект();
        if(time%3==0){
            let d = Math.random()*6+4;
            f_creat_obj('c0',300,['ally1'],this.x+Math.random()*80-40,this.y+Math.random()*80-40,{dw:1/d,dh:1/d,alpha:Math.random()*360});
        }
        this.f2();
    }
}