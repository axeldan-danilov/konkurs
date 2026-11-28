class c_spawn extends c_draw{
    constructor(x,y,step,count1,classes){
        super(x,y,step,count1,classes);
        this.className_ = 'c'+Math.round(Math.random()*8999+1000);
        this.interval1 = setInterval(()=>{
            if(document.getElementsByClassName(this.className_).length<7) obj['id'+count] = new c_opponent(this.x,this.y,wB/50,count++,['collision','opponent',this.className_]);
        },8000);
    }
    удалить(){
        super.удалить();
        clearInterval(this.interval1);
    }
    f_move(){
        super.f_move();
        if (!this.picture.classList.contains('collision')) this.y += wB/5;
    }
}