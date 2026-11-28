class c_boss1cannon extends c0{
    alpha_obj=0;
    f1(){
        this.alpha_obj=Math.atan2(obj_move.x-this.x,obj_move.y-this.y)*180/Math.PI;
        this.alpha+=(this.alpha_obj-this.alpha)/10;
        this.x = this.направляющий.x;
        this.y = this.направляющий.y;
        if(this.направляющий.life<=0)this.удалить_объект();
        if(time%75==0)f_creat_obj('c_oppbullet',0,['oppbullet'],this.x,this.y,{dw:0.2,dh:0.2,alpha:this.alpha,сместить:this.w/2,bgcolor:'red'});
        if(time%75==10)f_creat_obj('c_oppbullet',0,['oppbullet'],this.x,this.y,{dw:0.2,dh:0.2,alpha:this.alpha,сместить:this.w/2,bgcolor:'red'});
        if(time%75==20)f_creat_obj('c_oppbullet',0,['oppbullet'],this.x,this.y,{dw:0.2,dh:0.2,alpha:this.alpha,сместить:this.w/2,bgcolor:'red'});
        if(time%75==40)f_creat_obj('c_oppbullet',0,['oppbullet'],this.x,this.y,{dw:0.3,dh:0.3,alpha:this.alpha,сместить:this.w/2,bgcolor:'red'});
    }   
}