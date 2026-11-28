class c_t extends c0{
    f1(){
        this.повернуться_к(obj_move);
        this.вперед(4);
        if(((obj_move.x-this.x)**2+(obj_move.y-this.y)**2)**0.5 <= (obj_move.w/2+this.w/2)){
            this.удалить_объект();
        }
    }

}