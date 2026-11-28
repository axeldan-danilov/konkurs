function len(){
    lol = usl.innerHTML;
    

    if(lol==2){
        //let n = Math.floor(Math.random() * 90) + 10;
        let n = Math.floor(Math.random() * 45) * 2 + 11;
        let n1 = Math.floor(Math.random() * 45) * 2 + 10;
        if(time%100==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj'],0,100,{dw:2,dh:2,txt: n1});
        }
        if(time%200==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2,txt: n});
        }
    }

    if(lol==3){
        //let n = Math.floor(Math.random() * 90) + 10;
        function ne3() {
            do ne = Math.floor(Math.random() * 90) + 10;
            while (ne % 3 === 0);
            return ne;
        }
        let n = ne3();
        let n1 = Math.floor(Math.random() * 30) * 3 + 12;
        if(time%100==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj'],0,100,{dw:2,dh:2,txt: n1});
        }
        if(time%200==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2,txt: n});
        }
    }

    if(lol==5){
        //let n = Math.floor(Math.random() * 90) + 10;
        function ne5() {
            do neе = Math.floor(Math.random() * 90) + 10;
            while (neе % 5 === 0);
            return neе;
        }
        let n = ne5();
        let n1 = Math.floor(Math.random() * 18) * 5 + 10;
        if(time%100==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj'],0,100,{dw:2,dh:2,txt: n1});
        }
        if(time%200==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2,txt: n});
        }
    }

    if(lol==7){
        //let n = Math.floor(Math.random() * 90) + 10;
        function ne7() {
            do neее = Math.floor(Math.random() * 90) + 10;
            while (neее % 7 === 0);
            return neее;
        }
        let n = ne7();
        let n1 = Math.floor(Math.random() * 13) * 7 + 14;
        if(time%100==0){
        f_creat_obj('c_opponent',15000,['opponent','false_obj'],0,100,{dw:2,dh:2,txt: n1});
        }
        if(time%200==0){
        f_creat_obj('c_opponent',15000,['opponent','true_obj'],0,100,{dw:2,dh:2,txt: n});
        }
    }
}
