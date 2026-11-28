function f_preloader(event){
    //obj['id'+count] = new c_draw(1100,maxH*0.8-100,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(12*wB,maxH-3*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(12*wB,maxH-4*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(13*wB,maxH-5*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(13*wB,maxH-6*wB,0,count++,['collision','block1']);
    let block11 = obj['id'+count] = new c_draw(10*wB,maxH-2*wB,0,count++,['collision','block1']);

    obj['id'+count] = new c_draw(8*wB,maxH-3*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-3*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-4*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-5*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(9*wB,maxH-6*wB,0,count++,['collision','block1']);
    obj['id'+count] = new c_draw(8*wB,maxH-6*wB,0,count++,['collision','block1']);

    //создаем пол
    for(let i=0;i<=cB;i++){
        if(i>=5 && i<=5) continue;
        obj['id'+count] = new c_draw(i*wB,maxH,0,count++,['collision','block']);
    } 
    obj['id'+count] = new c_draw(14*wB,maxH-wB,0,count++,['collision_ally','fish']);
    //создаем второй ярус
    for(let i=1;i<=5;i++){
        obj['id'+count] = new c_draw(i*wB,maxH-4*wB,0,count++,['collision','block3']);
        obj['id'+count] = new c_draw((i+3)*wB,maxH-(5+i)*wB+3,0,count++,['collision','block1']);
        if(i<4)obj['id'+count] = new c_draw((i+3)*wB,maxH-(8+i)*wB,0,count++,['collision','block1']);
    } 
    obj['id'+count] = new c_draw(13*wB,maxH-7*wB,0,count++,['collision_ally','fish']);
    //создаем третий ярус
    for(let i=10;i<=cB-4;i++){
        obj['id'+count] = new c_draw(i*wB,2*wB,0,count++,['collision','block3']);
        if (i>15) obj['id'+count] = new c_draw((i+1)*wB,6*wB,0,count++,['collision','block3']);
        if(i%2==1) obj['id'+count] = new c_draw(i*wB,1*wB,0,count++,['collision_ally','fish']);
        if(i>15) obj['id'+count] = new c_draw((i+1)*wB,4*wB,0,count++,['collision_ally','fish']);
    } 
    obj['id'+count] = new c_draw(10*wB,1*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw((cB-4)*wB,2*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_opponent(11*wB,1*wB,wB/50,count++,['collision','opponent']);


    obj['id'+count] = new c_draw(4*wB,maxH-1*wB,0,count++,['collision','block2']);
    obj['id'+count] = new c_draw(6*wB,maxH-1*wB,0,count++,['collision','block2']);

    obj['id'+count] = new c_opponent(10*wB,maxH-4*wB,wB/50,count++,['collision','opponent']);

    obj['id'+count] = new c_spawn(14*wB,maxH-4*wB,0,count++,['collision','spawn','opponent']);
    obj['id'+count] = new c_spawn(20*wB,maxH-7*wB,0,count++,['collision','spawn','opponent']);

    hero = obj['id'+count] = new c_keep(1*wB,2*wB,0,count++,['collision','hero']);
    pause = false;
    all_bonus = document.getElementsByClassName('collision_ally').length;
    next_lvl = 5;
    drow();
}