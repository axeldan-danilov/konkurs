class prov_zony extends load_img{
    f_prov_zony(){
        if ((this.x>cvs.width) || (this.x<0) || (this.y>cvs.height-this.h) || (this.y<0)){
            if((this.collis==0) && (this.txt!='')){//если объект - снеговик
                if(this.otvet){//если правильный пример
                    lvl += 0.1;
                    if(this.dy == 15){//если отмечен, как правильный
                        lvl += 0.1;
                    }
                    creat_obj(++count,this.x-this.dx*2,this.y-this.dy*2,0,0,this.w,this.h,this.txt,false,-1,-1,'img/ball_plus.png','sprite_anim',0);
                    if(lvl > 5){
                        lvl = 5;
                    }
                }else{//если неправильный
                    lvl -= 0.2;
                    if(lvl < 0){
                        lvl = 0;
                    }
                }
                document.getElementById('schet').innerHTML = Math.round(lvl*10);
                console.log(Math.round(lvl*10));
            }
            return true;
        }else{
            if((this.pause==-1) && (this.count+1 >= (this.img.width/this.img.height))){//если удалить на последнем кадре
                return true;
            }else{
                if(this.collis>1){//если объект - снежок
                    for(let i=count;i>=1;i--){
                        if((obj[i].collis==1) && ((obj[i].x!=this.x) || (obj[i].y!=this.y))){
                            if(((this.x-obj[i].x)**2+(this.y-obj[i].y)**2)**0.5 < (obj[i].h)){                                
                                if(--obj[i].life<=0){
                                    if(obj[i].txt!=''){//если объект снеговик
                                        if(!obj[i].otvet){//если неправильный пример
                                            lvl += 0.1;
                                            creat_obj(++count,obj[i].x,obj[i].y,0,0,obj[i].w,obj[i].h,obj[i].txt,false,-1,-1,'img/ball_plus.png','sprite_anim',0);
                                            if(lvl >= 5){
                                                alert('Отличный результат!!! Ты победил!!!')
                                            }
                                        }else{//если правильный
                                            lvl -= 0.1;
                                            if(lvl < 0){
                                                lvl = 0;
                                            }
                                        }
                                    }    
                                        document.getElementById('schet').innerHTML = Math.round(lvl*10);
                                        creat_del_obj(i);                                     
                                }                                                               
                                return true;  
                            }                            
                        }
                    }
                    return false;
                }else{
                    return false;
                }                
            }            
        }
    }
}