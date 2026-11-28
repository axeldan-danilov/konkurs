class c_pu extends c0{
    f1(){
        if(time%50==0)this.alpha = Math.random()*135;
        this.вперед(2);
        if (this.x>=window.innerWidth)
            this.удалить_объект();
    }
}