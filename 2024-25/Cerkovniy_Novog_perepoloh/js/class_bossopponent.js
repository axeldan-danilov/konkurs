class c_bossopponent extends c0{
    q=0;
    wv=0;
    e=0;
    r=0;
    t=0;
    y=0;

    f1(){
        this.повернуться_к(obj_move)
        this.вперед(0.5);
        if(this.life<=750 && this.q<2){
            f_creat_obj('c_poison',0,['opponent','poison'],this.x+Math.random()*100-50,this.y+Math.random()*100-50,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
            this.q+=1;
            setTimeout(() =>scene1.classList.add('scene1class'), 0);
            setTimeout(() =>scene1.classList.remove('scene1class'), 1000);
        }
        if(this.life<=500 && this.wv<4){
            f_creat_obj('c_poison',0,['opponent','poison'],this.x+Math.random()*100-50,this.y+Math.random()*100-50,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
            this.wv+=1;
            setTimeout(() =>scene1.classList.add('scene1class'), 0);
            setTimeout(() =>scene1.classList.remove('scene1class'), 1000);
        }
        if(this.life<=250 && this.e<6){
            f_creat_obj('c_poison',0,['opponent','poison'],this.x+Math.random()*100-50,this.y+Math.random()*100-50,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
            this.e+=1;
            setTimeout(() =>scene1.classList.add('scene1class'), 0);
            setTimeout(() =>scene1.classList.remove('scene1class'), 1000);
        }
        if(this.life<=200 && this.r<8){
            f_creat_obj('c_poison',0,['opponent','poison'],this.x+Math.random()*100-50,this.y+Math.random()*100-50,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
            this.r+=1;
            setTimeout(() =>scene1.classList.add('scene1class'), 0);
            setTimeout(() =>scene1.classList.remove('scene1class'), 1000);
        }
        if(this.life<=150 && this.t<10){
            f_creat_obj('c_poison',0,['opponent','poison'],this.x+Math.random()*100-50,this.y+Math.random()*100-50,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
            this.t+=1;
            setTimeout(() =>scene1.classList.add('scene1class'), 0);
            setTimeout(() =>scene1.classList.remove('scene1class'), 1000);
        }
        if(this.life<=100 && this.y<15){
            f_creat_obj('c_poison',0,['opponent','poison'],this.x+Math.random()*100-50,this.y+Math.random()*100-50,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
            this.y+=1;
            setTimeout(() =>scene1.classList.add('scene1class'), 0);
            setTimeout(() =>scene1.classList.remove('scene1class'), 1000);
        }
    }
}