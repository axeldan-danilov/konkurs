function f_preloader(event){
    cB = 30;//всего блоков в ширину
    wB = window.innerWidth/cB;
    maxH = Math.trunc(window.innerHeight/wB)*wB;
    max_step = wB*0.08;
    //obj['id'+count] = new c_draw(1100,maxH*0.8-100,0,count++,['collision','block1']);
    /* obj['id'+count] = new c_draw(12*wB,maxH-3*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(12*wB,maxH-4*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(13*wB,maxH-5*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(13*wB,maxH-6*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(10*wB,maxH-2*wB,0,count++,['collision','block1']);

    obj['id'+count] = new c_draw(8*wB,maxH-3*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-3*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-4*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-5*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-6*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(8*wB,maxH-6*wB,0,count++,['collision','block1']); */

    for(let i=0;i<=cB;i++){
        if(i>=10)continue;
        obj['id'+count] = new c_draw(i*wB,maxH,0,count++,['collision','block']);
    }
    for(let i=0;i<=cB;i++){
        if(i<=25)continue;
        obj['id'+count] = new c_draw(i*wB,maxH,0,count++,['collision','block']);
    }
    obj['id'+count] = new c_draw(9*wB,maxH-1*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(26*wB,maxH-1*wB,0,count++,['collision','block2']);  
    for(let i=1;i<=6;i++){
        obj['id'+count] = new c_draw(i*wB,maxH-3*wB,0,count++,['collision','block3']);
    }
    obj['id'+count] = new c_draw(10*wB,maxH-10*wB,0,count++,['collision','block1']); 

    for(let i=13;i<=21;i++){
        obj['id'+count] = new c_draw(i*wB,maxH-11*wB,0,count++,['collision','block3']);
    }
    obj['id'+count] = new c_draw(14*wB,maxH-12*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(16*wB,maxH-12*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(18*wB,maxH-12*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(20*wB,maxH-12*wB,0,count++,['collision_ally','fish']);

    obj['id'+count] = new c_draw(9*wB,maxH-5*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(10*wB,maxH-6*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(10*wB,maxH-5*wB,0,count++,['collision','block3']);
    obj['id'+count] = new c_draw(10*wB,maxH-4*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(11*wB,maxH-5*wB,0,count++,['collision','block1']);

    obj['id'+count] = new c_draw(13*wB,maxH-7*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(13*wB,maxH-8*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(13*wB,maxH-3*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(13*wB,maxH-4*wB,0,count++,['collision_ally','fish']);

    obj['id'+count] = new c_draw(15*wB,maxH-5*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(16*wB,maxH-6*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(16*wB,maxH-5*wB,0,count++,['collision','block3']);
    obj['id'+count] = new c_draw(16*wB,maxH-4*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(17*wB,maxH-5*wB,0,count++,['collision','block1']);

    for(let i=2;i<=6;i++){
        obj['id'+count] = new c_draw(i*wB,maxH-8*wB,0,count++,['collision','block3']);
    }
    obj['id'+count] = new c_draw(3*wB,maxH-9*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(4*wB,maxH-9*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(5*wB,maxH-9*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(6*wB,maxH-9*wB,0,count++,['collision_ally','fish']);

    for(let i=22;i<=27;i++){
        obj['id'+count] = new c_draw(i*wB,maxH-7*wB,0,count++,['collision','block3']);
    }

    obj['id'+count] = new c_draw(27*wB,maxH-8*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(19*wB,maxH-4*wB,0,count++,['collision','block2']);
    for(let i=19;i<=27;i++){
        obj['id'+count] = new c_draw(i*wB,maxH-3*wB,0,count++,['collision','block3']);
    }
    obj['id'+count] = new c_draw(21*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(22*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(23*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(24*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(25*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(26*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    

    obj['id'+count] = new c_draw(24*wB,maxH-10*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(7*wB,maxH-8*wB,0,count++,['collision','block3']);

    /* for(let i=10;i<=cB-4;i++){
        obj['id'+count] = new c_draw(i*wB,2*wB,0,count++,['collision','block3']);
        if (i>15) obj['id'+count] = new c_draw((i+1)*wB,5*wB,0,count++,['collision','block3']);
        if(i%2==1) obj['id'+count] = new c_draw(i*wB,1*wB,0,count++,['collision_ally','fish']);
        if(i>15) obj['id'+count] = new c_draw((i+1)*wB,4*wB,0,count++,['collision_ally','fish']);
    } 
    obj['id'+count] = new c_draw(10*wB,1*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw((cB-4)*wB,1*wB,0,count++,['collision','block2']); */
    //obj['id'+count] = new c_opponent(11*wB,1*wB,wB/50,count++,['collision','opponent']);

    //obj['id'+count] = new c_opponent(10*wB,maxH-4*wB,wB/50,count++,['collision','opponent']);

    obj['id'+count] = new c_spawn(24*wB,maxH-11*wB,0,count++,['collision','spawn','opponent']);

    hero = obj['id'+count] = new c_jump(1*wB,maxH-4*wB,0,count++,['collision','hero']);
    pause = false;
    all_bonus = document.getElementsByClassName('collision_ally').length;
    next_lvl = 6;
    drow();
}


