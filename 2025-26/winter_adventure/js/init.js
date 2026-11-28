let key = {};
let time = 0;
let count = 0;
let obj = [];
let hero = {};
let hp = 3;//жизни
let cB = 26;//всего блоков в ширину
let wB = window.innerWidth/cB;
let maxH = Math.trunc(window.innerHeight/wB)*wB;
let max_step = wB*0.08;
let count_bonus = 0;
let pause = true;
let all_bonus = 1;
let next_lvl = 2;

let hit = new Audio('../sounds/hit.mp3');
hit.volume = 0.5;
let coin = new Audio('../sounds/coin.mp3');
hit.volume = 0.5;
let oof = new Audio('../sounds/oof.mp3');
oof.volume = 1;
let grr = new Audio('../sounds/grr.mp3');
grr.volume = 0.5;

function drow(){
    for(let key in obj){
        obj[key].f_move();
    } 
    for(let key in obj){
        obj[key].collisionHoriz = false;//пееред коллизией информаию о предыдущих контактах стираем
        for(let key1 in obj) if(key1 != key && key1 in obj && key in obj) f_collision(obj[key],obj[key1]);
    } 
        
    f_hero_();

    time++;
    if(!pause)requestAnimationFrame(drow);
}

addEventListener('keydown',function(event){
    //console.log(event.code);
    key[event.code] = true;
});
addEventListener('keyup',function(event){
    key[event.code] = false;
});

function f_hero_(){
    if(!(hero.picture.getAttribute('id') in obj) && hp>0){
        oof.play();
        hp--;
        hp1.style.width = 50*hp + 'px';
        hero = obj['id'+count] = new c_keep(1*wB,2*wB,0,count++,['collision','hero']);
    }

    if(key['ArrowUp'] && typeof(hero.f_jump)==='function') hero.f_jump();
    if(key['ArrowLeft'] && hero.step > -max_step) hero.step -= wB/200;
    if(key['ArrowRight'] && hero.step < max_step) hero.step += wB/200;
    if(key['ArrowDown']) hero.step = 0;
    if(!key['ArrowLeft'] && !key['ArrowRight'] && Math.abs(hero.step)>0) hero.step /= 1.1;
    if(Math.abs(hero.step)<0.0001){
        hero.step=0;
        hero.picture.classList.add('hero_stop');
    }else{
        hero.picture.classList.remove('hero_stop');
    }
    if(hero.gravity>1){
        hero.picture.classList.add('hero_jump');
    }else{
        hero.picture.classList.remove('hero_jump');
    }
    if(key['Space']){hero.tokeep = true;}else{hero.tokeep = false;}

    //проверить победу
    let obj_ally = document.getElementsByClassName('collision_ally');
    let obj_thanks = document.getElementsByClassName('thanks');
    bonus.getElementsByClassName('scroll')[0].style.height = 10 + (1-obj_ally.length/all_bonus)*50 + '%';
    if(obj_ally.length==0 && obj_thanks.length==0 && document.getElementsByClassName('door').length==0){
        obj['id'+count] = new c_door(wB*(cB-1),maxH-wB,0,count++,['door']);
        bonus.getElementsByClassName('scroll')[0].style.backgroundColor = 'red';
    }    
}

function f_collision(obj1,obj2){
    let col1 = obj1.picture.classList.contains('collision');
    let col2 = obj2.picture.classList.contains('collision');
    let col3 = obj1.picture.classList.contains('opponent');
    let col4 = obj2.picture.classList.contains('opponent');
    let col5 = obj1.picture.classList.contains('hero');
    let col6 = obj2.picture.classList.contains('hero');
    let col7 = obj1.picture.classList.contains('collision_ally');
    let col8 = obj2.picture.classList.contains('collision_ally');
    let col9 = obj1.picture.classList.contains('door');
    let col10 = obj2.picture.classList.contains('door');
    if(col1 && col2){
        if(obj1.f_collide(obj2)){
            if(col5 && col4){
                if(Math.abs(Math.atan2(obj2.x-hero.x,obj2.y-hero.y)*180/Math.PI)<43){
                    hit.play();
                    obj2.picture.classList.remove('collision');
                }else{
                    grr.play();
                    hero.picture.classList.remove('collision');
                }
            } 
            if(col6 && col3){
                if(Math.abs(Math.atan2(obj1.x-hero.x,obj1.y-hero.y)*180/Math.PI)<43){
                    hit.play();
                    obj1.picture.classList.remove('collision');
                }else{
                    grr.play();
                    hero.picture.classList.remove('collision');
                }
            } 
        }
        /* obj1.picture.classList.add('taking_damage');
        setTimeout(()=>obj1.picture.classList.remove('taking_damage'),5000); */
    }
    if(col5 && col8 || col6 && col7){//столкнулись с союзником
        if(obj1.f_collide(obj2)){
            if(col5){
                coin.play();
                obj['id'+count] = new c_thanks(obj2.x,obj2.y,wB/2,count++,['thanks']);
                obj2.удалить();
            }else{
                coin.play();
                obj['id'+count] = new c_thanks(obj1.x,obj1.y,wB/2,count++,['thanks']);
                obj1.удалить();
            }
        }
    }
    if(col5 && col10 || col6 && col9){//столкнулись с дверью
        if(obj1.f_collide(obj2)){
            window.location.href = "../level"+next_lvl+"/index.html";
        }
    }
}