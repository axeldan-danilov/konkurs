class c_opponent extends c0{
    f1(){
        this.вперед(1);
        if(this.y>window.innerHeight){
            this.удалить_объект();
            жизни -= 1;
            if(жизни < 0){
                alert("Увы, но подарки мы упустили...");
                pause = true;
            } 
        }
    }
}