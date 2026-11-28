class c_bossopponentlife extends c0{
    f1(){
        this.picture.innerHTML=this.направляющий.life;
        if(this.направляющий.life<=0)this.удалить_объект();
    }
}