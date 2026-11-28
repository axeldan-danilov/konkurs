let shoot = 5;
let bulletdmg = 1;
let bulletcolor = 'yellow';
let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let obj_move = {};
let cursor;
let hp = 100;
let maxhp = 100;
let damage = true;
let keys ={
    Escape: false,
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false,
    KeyQ: false,
}
let cost1 = 300;
let cost2 = 1000;
let cost3 = 500;
let cursdwh = 0.1;
let arm = 0;
let c2 = 0;
let t2 = 0;
let bosscount = 0;
let pluslife2 = 0;
let pluslife = 0;
let dt;
let cannons = 0;
let lasers = 0;
let saws = 0;
let scrap = 3000;
function f_preloader(){
    date1 = Date.now();
    preloader.className = '';
    preloader.hidden = true;   
    time = 0;
    ball = 0;
    count = 0;
    f_creat_obj('c0',0,['weapon'],window.innerWidth*0.5,window.innerHeight*0.5,{dw:0.7,dh:0.7,alpha:180,txt:hp});
    obj_move = obj['id'+(count-1)];
    f_creat_obj('c0',0,['cursor'],0,window.innerHeight*0.9,{dw:cursdwh,dh:cursdwh,alpha:180});
    cursor = obj['id'+(count-1)];
    pause = false; 
    drow();
}

function drow(){
    let opponentt = document.getElementsByClassName('scrap');
    let allyy = document.getElementsByClassName('weapon');
    for(let op of opponentt){
        let o = obj[op.getAttribute('id')];
        for(let al of allyy){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                o.удалить_объект()
                scrap++;
                scrapcount.innerHTML=scrap;
                } 
            }
        }
    let opponent = document.getElementsByClassName('opponent');
    let ally = document.getElementsByClassName('ally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                a.удалить_объект();
                if(o.life > 0)o.life-=bulletdmg;
                o.picture.innerHTML = o.life;
                if(o.life <= 0){
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    o.picture.classList.add('killer');
                    setTimeout(()=>o.удалить_объект(),300);
                    hp++;
                    if(hp>=maxhp)hp = maxhp;
                    obj_move.picture.innerHTML = hp;
                } 
            }
        }
    }
    opponent = document.getElementsByClassName('opponent');
    ally = document.getElementsByClassName('laserally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                a.удалить_объект();
                if(o.life > 0)o.life-=bulletdmg*2;
                o.picture.innerHTML = o.life;
                if(o.life <= 0){
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    o.picture.classList.add('killer');
                    setTimeout(()=>o.удалить_объект(),300);
                    hp++;
                    if(hp>=maxhp)hp = maxhp;
                    obj_move.picture.innerHTML = hp;
                } 
            }
        }
    }
    opponent = document.getElementsByClassName('gigaopponent');
    ally = document.getElementsByClassName('ally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                a.удалить_объект();
                if(o.life > 0)o.life-=bulletdmg;
                o.picture.innerHTML = o.life;
                if(o.life <= 0){
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    o.picture.classList.add('killer');
                    setTimeout(()=>o.удалить_объект(),300);
                    hp+=3;
                    if(hp>=maxhp)hp = maxhp;
                    obj_move.picture.innerHTML = hp;
                } 
            }
        }
    }
    opponent = document.getElementsByClassName('gigaopponent');
    ally = document.getElementsByClassName('laserally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                a.удалить_объект();
                if(o.life > 0)o.life-=bulletdmg*2;
                o.picture.innerHTML = o.life;
                if(o.life <= 0){
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    f_creat_obj('c_scrap',0,['scrap'],o.x+Math.random()*50-25,o.y+Math.random()*50-25,
                    {dw:0.2,dh:0.2,alpha:0});
                    o.picture.classList.add('killer');
                    setTimeout(()=>o.удалить_объект(),300);
                    hp+=3;
                    if(hp>=maxhp)hp = maxhp;
                    obj_move.picture.innerHTML = hp;
                } 
            }
        }
    }
    opponent = document.getElementsByClassName('oppbullet');
    ally = document.getElementsByClassName('weapon');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                o.повернуться_к(a);
                o.вперед(o.w*3/4);
                o.удалить_объект();
                hp-=Math.round(0.4*o.w);
                obj_move.picture.innerHTML = hp;
            }
        }
    }
    opponent = document.getElementsByClassName('boss');
    ally = document.getElementsByClassName('ally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')]
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                a.удалить_объект();
                o.life-=bulletdmg;
                o.picture.innerHTML = o.life;
                if(o.life <= 0){
                    o.удалить_объект();
                    for(let c in obj){
                        if(obj[c].picture.className.indexOf("opponent")>=0){
                            obj[c].picture.classList.add('killer');
                            setTimeout(()=>obj[c].удалить_объект(),300);
                        };
                    }
                    bosscount += 1;
                    console.log(bosscount);
                    if(hp>=maxhp)hp = maxhp;
                    obj_move.picture.innerHTML = hp;
                }
            }
        }
    }
    opponent = document.getElementsByClassName('boss');
    ally = document.getElementsByClassName('laserally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')]
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                a.повернуться_к(o);
                a.вперед(a.w*3/4);
                a.удалить_объект();
                o.life-=bulletdmg;
                o.picture.innerHTML = o.life;
                if(o.life <= 0){
                    o.удалить_объект();
                    for(let c in obj){
                        if(obj[c].picture.className.indexOf("opponent")>=0){
                            obj[c].picture.classList.add('killer');
                            setTimeout(()=>obj[c].удалить_объект(),300);
                        };
                    }
                    bosscount += 1;
                    if(hp>=maxhp)hp = maxhp;
                    obj_move.picture.innerHTML = hp;
                }
            }
        }
    }
    opponent = document.getElementsByClassName('opponent');
    ally = document.getElementsByClassName('weapon');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                o.удалить_объект();
                if(arm != 1){
                    hp-=5;
                    obj_move.picture.classList.add('damage');
                    setTimeout(() => {
                        obj_move.picture.classList.remove('damage');
                    }, 300);
                }
                if(hp <= 0)endgame();
                a.picture.innerHTML = hp;
                
            }
        }
    }
    opponent = document.getElementsByClassName('gigaopponent');
    ally = document.getElementsByClassName('weapon');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                o.удалить_объект();
                if(arm != 1)hp-=30;
                if(hp <= 0)endgame();
                a.picture.innerHTML = hp;
               
            }
        }
    }
    opponent = document.getElementsByClassName('boss');
    ally = document.getElementsByClassName('weapon');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                hp-=1000;
                if(hp <= 0)endgame();
                a.picture.innerHTML = hp;
               
            }
        }
    }
    opponent = document.getElementsByClassName('cursor');
    ally = document.getElementsByClassName('ally');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        for(let al of ally){            
            let a = obj[al.getAttribute('id')];
            if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
                if(damage)hp-=1;
                if(hp <= 0)endgame();
                obj_move.picture.innerHTML = hp;
                a.удалить_объект();
                o.picture.classList.add('shot');
                setTimeout(() => {
                    o.picture.classList.remove('shot');
                }, 300);
            }
        }
    }
    
    opponent = document.getElementsByClassName('bonus');
    let a = obj_move;
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        if(((o.x-a.x)**2+(o.y-a.y)**2)**0.5 <= (o.w/2+a.w/2)){
            if(o.picture.className.indexOf("bonus0")>=0){
                hp+=20;
                if(hp>=maxhp)hp = maxhp;
                obj_move.picture.innerHTML = hp;
            }
            if(o.picture.className.indexOf("bonus1")>=0){
                damage = false;
                obj_move.picture.classList.add('armor');
                arm = 1;
                setTimeout(() => {
                    damage =true;
                    obj_move.picture.classList.remove('armor');
                    arm = 0;
                }, 1000);
            }
            if(o.picture.className.indexOf("bonus2")>=0){
                bulletdmg++;
                bulletcolor = 'red';
                setTimeout(() =>{
                    bulletdmg--;
                    bulletcolor = 'yellow'
                }, 10000);
            }
            if(o.picture.className.indexOf("bonus3")>=0){
                obj_move.picture.classList.add('shoot');
                shoot -= 2;
                setTimeout(() => {
                    shoot += 2;
                    obj_move.picture.classList.remove('shoot');
                }, 10000);
            }
            o.удалить_объект();
        }
    }

    opponent = document.getElementsByClassName('laser');
    for(let op of opponent){
        let o = obj[op.getAttribute('id')];
        if(obj_move.x > (o.x - o.w/2) && obj_move.x < (o.x + o.w/2)){
                if(arm != 1)hp-=20;
                if(hp <= 0)endgame();
                obj_move.picture.innerHTML = hp;
                o.удалить_объект();
        }
    }
    let f = document.getElementsByClassName('opponent');
    for(let f1 of f ){
        let f2 = obj[f1.getAttribute('id')];
        f1.style.borderRadius = ((f2.maxlife-f2.life)/f2.maxlife)/2*100+'%';
    }
    let ff = document.getElementsByClassName('gigaopponent');
    for(let f1 of ff ){
        let f2 = obj[f1.getAttribute('id')];
        f1.style.borderRadius = ((f2.maxlife-f2.life)/f2.maxlife)/2*100+'%';
    }
    let fff = document.getElementsByClassName('boss');
    for(let f1 of fff ){
        let f2 = obj[f1.getAttribute('id')];
        f1.style.borderRadius = ((f2.maxlife-f2.life)/f2.maxlife)/2*100+'%';
    }
    obj_move.picture.style.borderRadius = hp/2+'%';
    if(bosscount >= 0){
        pluslife2 += 0.001;
        pluslife = Math.round(pluslife2)
    }
    if(bosscount == 1 && maxhp!=150){
        maxhp=150;
        hp=maxhp;
        cursdwh += 0.1;
        shoot = 4;
        document.getElementById('buyitem2').hidden=false;
        document.getElementById('item2icon').hidden=false;
        document.getElementById('item2cost').hidden=false;
    }
    
    obj_move.повернуться_к(cursor);
    if(time%shoot==0)f_creat_obj('c_ally',0,['ally'],obj_move.x,obj_move.y,{dw:0.07,dh:0.07,alpha:obj_move.alpha+Math.random()*10-5,сместить:obj_move.w/2,bgcolor:bulletcolor});
    Crt();
    f_showtime();

    for(let value in obj){      
        obj[value].f0();
        obj[value].f1();
    }        
    O_Move();
    time++;
    if(!pause) requestAnimationFrame(drow);
    if(cannons>=5){
        item1cost.innerHTML="Max";
    }
    if(saws>=1){
        item3cost.innerHTML="Max";
    }
    if(lasers==1){
        item2cost.innerHTML="Press Q";
    }
    if(lasers==3){
        item2cost.innerHTML="Ready";
    }
    if(lasers>=1 && keys.KeyQ){
        item2cost.innerHTML="Reloading...";
        lasers=2;
        setTimeout(() => {
            lasers=3;
        }, 20000);
    }
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
}

document.onmousemove = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')&&(typeof(cursor.picture)!='undefined')){
        cursor.x = event.clientX;
        cursor.y = event.clientY;
        
    }
}

document.onmousedown = function(event){
    if((!pause)&&(typeof(obj_move.picture)!='undefined')){        
    }
} 
document.addEventListener('keydown', function(event){
    keys[event.code] = true;
    if(keys.Escape){
        pause=!pause;
        if(!pause){
            document.getElementById('pause').hidden=true;
            drow();
            date1+=(Date.now()-dt);
        }
        else{
            document.getElementById('pause').hidden=false;
            dt = Date.now();
        }
    }
});
document.addEventListener('keyup', function(event){
    keys[event.code] = false;
});
function endgame(){
    alert('Score: '+timer1.innerHTML);
    pause = true;
}
function f_showtime(){
    let t1 = Math.round((Date.now() - date1)/1000);
    let c1 = Math.trunc(t1/60);
    timer1.innerHTML = c1+":"+(t1-60*c1);
    if((t1-60*c1)<10)  timer1.innerHTML = c1+":0"+(t1-60*c1);
    t2 = t1;
    c2 = c1;
}
function O_Move(){
    let speed = 3;
    if(keys.KeyW)obj_move.y -= speed;
    if(keys.KeyA)obj_move.x -= speed;
    if(keys.KeyS)obj_move.y += speed;
    if(keys.KeyD)obj_move.x += speed;
}
function f_buyitem1click(){
    if(scrap>=cost1 && cannons<5){
        scrap-=cost1;
        scrapcount.innerHTML=scrap;
        f_creat_obj('c_cannon',0,['cannon'],obj_move.x,obj_move.y,{dw:0.3,dh:0.3})
        cannons++;
        cost1+=300;
        item1cost.innerHTML=cost1;
    }
}
function f_buyitem2click(){
    if(scrap>=1000 && lasers<1){
        scrap-=1000;
        scrapcount.innerHTML=scrap;
        f_creat_obj('c_lasercannon',0,['lasercannon'],obj_move.x,obj_move.y,{dw:0.4,dh:0.4})
        lasers++;
    }
}
function f_buyitem3click(){
    if(scrap>=500 && saws<1){
        scrap-=500;
        scrapcount.innerHTML=scrap;
        f_creat_obj('c_saw',0,['saw'],obj_move.x,obj_move.y,{dw:0.4,dh:0.4,направляющий:obj_move})
        saws++;
    }
}
function Crt(){
    if(time==0)f_creat_obj('c_hat',0,['hat'],obj_move.x,obj_move.y,{dw:0.2,dh:0.2,alpha:0});
    if(time%6==0){
        f_creat_obj('c_snow',0,['snow'],0,window.innerHeight*0.01,{dw:0.2,dh:0.2,alpha:-10,life:20+pluslife});
    }
    if(time>100)if(time%500==0){
        if(Math.random()*1>0.5){
            f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:20+pluslife,txt:20+pluslife});
        }else{
            f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:20+pluslife,txt:20+pluslife});
        }
    }
    if(bosscount >= 1)if(time%500==0){
        if(Math.random()*1>0.5){
            f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:20+pluslife,txt:20+pluslife});
        }else{
            f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:20+pluslife,txt:20+pluslife});
        }
    }
    if(time==5000){
        if(Math.random()*1>0.5){
            f_creat_obj('c_bossopponent',0,['boss'],0,window.innerHeight*0.1,{dw:2,dh:2,alpha:0,life:1000,txt:1000});
        }else{
            f_creat_obj('c_bossopponent',0,['boss'],0,window.innerHeight*0.9,{dw:2,dh:2,alpha:0,life:1000,txt:1000});
        }
        boss1 = obj['id'+(count-1)];
        f_creat_obj('c_boss1cannon',0,['boss1cannon'],boss1.x,boss1.y,{dw:0.7,dh:1,alpha:0,направляющий:boss1});
        f_creat_obj('c_bossopponentlife',0,['bossopponentlife'],window.innerWidth*0.48,window.innerHeight*0.1,{dw:0.5,dh:1,alpha:0,txt:boss1.life,направляющий:boss1});
    }
    if(time>600)if(time%1000==0){
        if(Math.random()*1>0.5){
            f_creat_obj('c_opponent',0,['gigaopponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:50,txt:50});
        }else{
            f_creat_obj('c_opponent',0,['gigaopponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:50,txt:50});
        }
    }
    if(bosscount >= 1)if(time%500==0){
        if(Math.random()*1>0.5){
            f_creat_obj('c_opponent',0,['gigaopponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:50,txt:50});
        }else{
            f_creat_obj('c_opponent',0,['gigaopponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:50,txt:50});
        }
    }
    if(time%100==0)if(Math.random()*1>0.5){
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:5+pluslife,txt:5+pluslife});
    }else{
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:5+pluslife,txt:5+pluslife});
    }

    if(bosscount >= 1)if(time%300==0)if(Math.random()*1>0.5){
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
    }else{
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:10+pluslife,txt:10+pluslife});
    }

    if(time>200)if(time%1000==0){
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:7+pluslife,txt:7+pluslife});
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:5+pluslife,txt:5+pluslife});
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:9+pluslife,txt:9+pluslife});
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:5+pluslife,txt:5+pluslife});
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:3+pluslife,txt:3+pluslife});
        f_creat_obj('c_opponent',0,['opponent'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:1+pluslife,txt:1+pluslife});
    }

    if(bosscount >= 1)if(time%3500==0){
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:7+pluslife,txt:7+pluslife});
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:5+pluslife,txt:5+pluslife});
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:9+pluslife,txt:9+pluslife});
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:5+pluslife,txt:5+pluslife});
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.1,{dw:0.6,dh:0.6,alpha:0,life:3+pluslife,txt:3+pluslife});
        f_creat_obj('c_poison',0,['opponent','poison'],0,window.innerHeight*0.9,{dw:0.6,dh:0.6,alpha:0,life:1+pluslife,txt:1+pluslife});
    }

    if(time%500==0){
        f_creat_obj('c_bonus',0,[f_bonus(),"bonus"],0,Math.random()*window.innerHeight,{dw:0.6,dh:0.6,alpha:0});
    }
    if(time>500)if(time%200==0){
        f_creat_obj('c_prelaser',1000,['prelaser'],0,window.innerHeight*0.5,{dw:0.6,dh:15,alpha:0});
        setTimeout(() => {
            let a = document.getElementsByClassName("prelaser");
            for(let value of a){
                value.classList.add("laser");
            }
        }, 500);
    }
    if(time>700)if(time%500==0){
        f_creat_obj('c_prelaser',1000,['prelaser'],0,window.innerHeight*0.5,{dw:0.8,dh:12,alpha:Math.random()*40-20});
        setTimeout(() => {
            f_creat_obj('c_prelaser',1000,['prelaser'],0,window.innerHeight*0.5,{dw:0.8,dh:12,alpha:Math.random()*40-20});
            setTimeout(() => {
                f_creat_obj('c_prelaser',1000,['prelaser'],0,window.innerHeight*0.5,{dw:0.8,dh:12,alpha:Math.random()*40-20});
                setTimeout(() => {
                    f_creat_obj('c_prelaser',1000,['prelaser'],0,window.innerHeight*0.5,{dw:0.8,dh:12,alpha:Math.random()*40-20});
                    setTimeout(() => {
                        f_creat_obj('c_prelaser',1000,['prelaser'],0,window.innerHeight*0.5,{dw:0.8,dh:12,alpha:Math.random()*40-20});
                    }, 100);
                }, 100);
            }, 100);
        }, 100)


        
        setTimeout(() => {
            let a = document.getElementsByClassName("prelaser");
            for(let value of a){
                value.classList.add("laser");
            }
        }, 500);
    }
}

function f_bonus(){
    let bonus = Math.round(Math.random()*3);
    return 'bonus'+bonus;
    console.log(bonus);
}