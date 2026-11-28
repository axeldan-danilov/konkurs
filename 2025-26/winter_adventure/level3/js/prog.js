function f_preloader(event){
    for(let i = 0; i < cB+2; i++){
        if(i < 13 || i > 15){
            obj['id'+count] = new c_draw((i-1)*wB, maxH, 0, count++, ['collision','block']);
        }
    }

    obj['id'+count] = new c_draw(wB*2, maxH-wB*8, 0, count++, ['walltp']);
    obj['id'+count] = new c_draw(wB*9, maxH-wB*8, 0, count++, ['walltp']);
    obj['id'+count] = new c_draw(wB*10, maxH-wB*8, 0, count++, ['walltp']);

    for(let i = 0; i < 5; i++){
            obj['id'+count] = new c_draw(4*wB, (maxH-wB)-i*wB, 0, count++, ['walltp']);
    }

    for(let i = 0; i < 9; i++){
            obj['id'+count] = new c_draw(i*wB+2*wB, maxH-7*wB, 0, count++, ['walltp']);
    }

    obj['id'+count] = new c_draw(11*wB, maxH-wB*3, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(11*wB, maxH-wB*6, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(14.6*wB, maxH-wB*1.5, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(14.6*wB, maxH-wB*4.5, 0, count++, ['collision','wall']);

    for(let i = 0; i < 5; i++){ /* первая стена */
            obj['id'+count] = new c_draw(10*wB, (maxH-wB*3)-i*wB, 0, count++, ['collision','wall']);
    }
    for(let i = 0; i < 7; i++){ /* вторая стена */
            obj['id'+count] = new c_draw(16*wB, (maxH-wB)-i*wB, 0, count++, ['collision','wall']);
    }

    obj['id'+count] = new c_draw(wB, maxH-wB*7, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(wB, maxH-wB*8, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(3*wB, maxH-wB*8, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(3*wB, maxH-wB*9, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(4*wB, maxH-wB*8, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(5*wB, maxH-wB*8, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(wB*6, maxH-wB, 0, count++, ['collision','block1']);
    obj['id'+count] = new c_draw(wB*21, maxH-wB*6, 0, count++, ['collision','block1']);
    obj['id'+count] = new c_draw(wB*21, maxH-wB*7, 0, count++, ['collision','block1']);
    obj['id'+count] = new c_draw(12*wB, maxH-wB*9, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(11*wB, maxH-wB*9, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(11*wB, maxH-wB*9, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(10*wB, maxH-wB*9, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(9*wB, maxH-wB*9, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(8*wB, maxH-wB*8, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(7*wB, maxH-wB*8, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(6*wB, maxH-wB*8, 0, count++, ['collision','wall']);
    obj['id'+count] = new c_draw(8*wB, maxH-wB*9, 0, count++, ['collision','wall']);

    for(let i = 0; i < 10; i++){ /* вторая стена */
            obj['id'+count] = new c_draw(i*wB+wB, maxH-6*wB, 0, count++, ['collision', 'wall']);
    }

    obj['id'+count] = new c_draw(10*wB, maxH-wB, 0, count++, ['walltp']);
    obj['id'+count] = new c_draw(10*wB, maxH-wB*2, 0, count++, ['walltp']);

    obj['id'+count] = new c_opponent(5*wB,maxH-11*wB,wB/50,count++,['collision','opponent']);
    obj['id'+count] = new c_opponent(6*wB,maxH-11*wB,wB/50,count++,['collision','opponent']);
    obj['id'+count] = new c_opponent(17*wB,maxH-7*wB,wB/50,count++,['collision','opponent']);
    obj['id'+count] = new c_opponent(19*wB,maxH-7*wB,wB/50,count++,['collision','opponent']);
    obj['id'+count] = new c_opponent(2*wB,maxH-7*wB,wB/50,count++,['collision','opponent']);
    obj['id'+count] = new c_opponent(9*wB,maxH-7*wB,wB/50,count++,['collision','opponent']);

    for(let i = 0; i < 5; i++){ /* лёд */
            obj['id'+count] = new c_draw(wB*17+i*wB, maxH-wB*5, 0, count++, ['collision','block1']);
    }

    obj['id'+count] = new c_draw(8*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(5*wB,maxH-9*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(6*wB,maxH-9*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(6*wB,maxH-7*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(5.5*wB,maxH-10*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(18*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(19*wB,maxH-6*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(18*wB,maxH-7*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(19*wB,maxH-7*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(11*wB,maxH-4*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(14.6*wB,maxH-2.5*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(14.6*wB,maxH-5.5*wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(18*wB,maxH-wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(19*wB,maxH-wB,0,count++,['collision_ally','fish']);
    obj['id'+count] = new c_draw(20*wB,maxH-wB,0,count++,['collision_ally','fish']);
    
    obj['id'+count] = new c_spawn(22*wB,maxH-5*wB,0,count++,['collision','spawn','opponent']);
    hero = obj['id'+count] = new c_keep(7*wB,maxH-2*wB,0,count++,['collision','hero']);
    pause = false;
    all_bonus = document.getElementsByClassName('collision_ally').length;
    next_lvl = 4;
    drow();
}
