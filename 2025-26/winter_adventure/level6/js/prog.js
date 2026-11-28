function f_preloader(event){
    cB = 37;//всего блоков в ширину
    wB = window.innerWidth/cB;
    maxH = Math.trunc(window.innerHeight/wB)*wB;
    max_step = wB*0.08;
    obj['id'+count] = new c_draw(1*wB,maxH-3*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(4*wB,maxH-2*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(4*wB,maxH-3*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(6*wB,maxH-3*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(6*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(9*wB,maxH-4*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(9*wB,maxH-5*wB,0,count++,['collision_ally','fish']);

    obj['id'+count] = new c_draw(3*wB,maxH-5*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(3*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(5*wB,maxH-7*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(5*wB,maxH-8*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(7*wB,maxH-6*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(7*wB,maxH-7*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(13*wB,maxH-5*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(13*wB,maxH-7*wB,0,count++,['collision','block2']);

    for(let i=5;i<=17;i++){
        obj['id'+count] = new c_draw(19*wB,maxH-i*wB,0,count++,['collision','block3']);
        obj['id'+count] = new c_draw(20*wB,maxH-i*wB,0,count++,['collision','block3']);
    }
    for(let i=6;i<=17;i+=2){
        obj['id'+count] = new c_draw(18*wB,maxH-i*wB,0,count++,['collision','block3']);
    }
    for(let i=6;i<=17;i+=2){
        obj['id'+count] = new c_draw(21*wB,maxH-i*wB,0,count++,['collision','block3']);
    }

    for(let i=1;i<=14;i+=1){
        obj['id'+count] = new c_draw(i*wB,maxH-14*wB,0,count++,['collision','block3']);
    }
    for(let i=5;i<=13;i+=3){
        obj['id'+count] = new c_draw(i*wB,maxH-15*wB,0,count++,['collision','collision_ally','block2']);
    }

    for(let i=17;i<=23;i++){
        obj['id'+count] = new c_draw(i*wB,maxH-4*wB,0,count++,['collision','block3']);
    }

    for(let i=25;i<=35;i+=1){
        obj['id'+count] = new c_draw(i*wB,maxH-5*wB,0,count++,['collision','block3']);
    }
    obj['id'+count] = new c_draw(25*wB,maxH-6*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(35*wB,maxH-6*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_spawn(28*wB,maxH-9*wB,0,count++,['collision','spawn','opponent']);
    obj['id'+count] = new c_spawn(32*wB,maxH-9*wB,0,count++,['collision','spawn','opponent']);
    obj['id'+count] = new c_draw(26*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(27*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(28*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(29*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(30*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(31*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(32*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(33*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(34*wB,maxH-6*wB,0,count++,['collision_ally','fish']);

    obj['id'+count] = new c_spawn(3*wB,maxH-15*wB,0,count++,['collision','spawn','opponent']);
    obj['id'+count] = new c_spawn(3*wB,maxH-16*wB,0,count++,['collision','spawn','opponent']);
    obj['id'+count] = new c_spawn(3*wB,maxH-17*wB,0,count++,['collision','spawn','opponent']);

    hero = obj['id'+count] = new c_jump(1*wB,maxH-4*wB,0,count++,['collision','hero']);
    pause = false;
    all_bonus = document.getElementsByClassName('collision_ally').length;
    next_lvl = 1;
    drow();
}


