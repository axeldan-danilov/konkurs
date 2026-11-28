class c_ally extends c0{
    x1=0;
    f1(){
        if(typeof(this.направляющий)!='undefined' && this.x1==0) this.x1 = this.направляющий.x;
        this.y -= 7;
        this.x = 5*Math.sin(0.05*this.y) + this.x1;
        if(time%3==0){
            let d = Math.random()*6+4;
            f_creat_obj('c0',300,['ally1'],this.x+Math.random()*80-40,this.y+Math.random()*80-40,{dw:1/d,dh:1/d,alpha:Math.random()*360});
        }
        this.f2();
    }
}