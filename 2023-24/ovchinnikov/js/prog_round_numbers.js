let obj = [];
let count = 0;
let time = 0;
let ball = 0;
let pause = true;
let date1 = Date.now();
let stepSize=5;
let keys ={
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
}

document.addEventListener('keydown', (event)=>{
    keys[event.key]=true;
});
document.addEventListener('keyup', (event)=>{
    keys[event.key]=false;
});
document.addEventListener('keykeft', (event)=>{
    keys[event.key]=true;
});
document.addEventListener('keyright', (event)=>{
    keys[event.key]=false;
});





let audio_fon = new Audio('audio/round_numbers/fon1.mp3');
audio_fon.loop = true;
audio_fon.volume = 0.7;
function f_preloader(){  
    if((Date.now()-date1)>=1000){
        count = 0;
        time = 0;
        ball = 0;
        f_creat_obj('c0',0,['cursor'],0,0,{});
        f_creat_obj('c0',0,['weapon'],window.innerWidth/2,0,{dw:2,dh:2,txt:0});
        pause = false;
        drow();
        audio_fon.play();
        preloader.className = '';
        preloader.hidden = true;
    }
    
}

function drow(){
    let ally = document.getElementsByClassName('ally');
    let opponent = document.getElementsByClassName('opponent');
    for(op of opponent){
        let o = obj[op.getAttribute('id')];
        for(al of ally){
            let a = obj[al.getAttribute('id')];
            let dx = o.x - a.x;
            let dy = o.y - a.y;
            let c = (dx**2 + dy**2)**0.5;
            let sr = o.w/2 + a.w/2;
            if (c <= sr){
                o.picture.classList.remove('anim_border');
                setTimeout(()=> o.picture.classList.add('anim_border'),0);
                playsound('audio/round_numbers/tomat2.wav');
                o.picture.innerHTML = parseInt(o.picture.innerHTML) + parseInt(a.picture.innerHTML);
                if(parseInt(o.picture.innerHTML%10)==0){
                    o.picture.classList.add('bullet');
                }else{
                    o.picture.classList.remove('bullet');
                }
                a.удалить_объект();
            }
        }
        if (!pause){
            if (keys.ArrowUp)obj['id1'].идти_в(obj['id1'].x, obj['id1'].y - stepSize); 
            if (keys.ArrowDown)obj['id1'].идти_в(obj['id1'].x, obj['id1'].y + stepSize); 
            if (keys.ArrowLeft)obj['id1'].идти_в(obj['id1'].x - stepSize, obj['id1'].y); 
            if (keys.ArrowRight)obj['id1'].идти_в(obj['id1'].x + stepSize, obj['id1'].y); 
        }
        let a = obj['id1'];
        let dx = o.x - a.x;
        let dy = o.y - a.y;
        let c = (dx**2 + dy**2)**0.5;
        let sr = o.w/2 + a.w/2;
        if (c <= sr){             
            if(parseInt(o.picture.innerHTML)%10==0){
                f_creat_obj('c_prize',1000,[],obj['id1'].x,obj['id1'].y-obj['id1'].w/2,{музыка:'audio/money.wav',txt:'+'+o.picture.innerHTML,color:'lime'});
                a.picture.innerHTML = parseInt(a.picture.innerHTML) + parseInt(o.picture.innerHTML);
            }else{
                f_creat_obj('c_prize',1000,[],obj['id1'].x,obj['id1'].y-obj['id1'].w/2,{музыка:'audio/round_numbers/tomat2.wav',txt:'-'+o.picture.innerHTML,color:'red'});
                a.picture.innerHTML = parseInt(a.picture.innerHTML) - parseInt(o.picture.innerHTML);
            }
            o.удалить_объект();
        } 
    }

    for(let value in obj){
        obj[value].f0();
        obj[value].f1();
    }       

    if((time%400==0) || (time>3000 && time%300==0) || (time>7000 && time%200==0)){
        f_creat_obj('c_opponent',20000,['opponent'],obj['id1'].x,obj['id1'].y,{alpha:Math.random()*200-100,сместить:window.innerWidth/2.5,txt:Math.round(Math.random()*15+3)});
        obj['id'+(count-1)].alpha -= 180;
    }

    if(time==10000){
        preloader.className = 'personaj';
        preloader.hidden = false;
        preloader.innerHTML = 'Ваш результат: '+obj['id1'].picture.innerHTML;
        pause = true;
        for(let value of obj) obj[value].удалить_объект();
        audio_fon.pause();
        date1 = Date.now();
    }

    time++;
    if(!pause) requestAnimationFrame(drow);
    
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className; 
}

document.onmousemove = function(event){
    if((!pause) && (typeof(obj['id0'])!='undefined')){
       obj['id0'].идти_в(event.clientX,event.clientY);
       obj['id1'].повернуться_к(obj['id0']);
       let o = obj['id0'];
       let a = obj['id1'];
       let dx = o.x - a.x;
       let dy = o.y - a.y;
       let max = window.innerWidth/6;
       let h = (dx**2 + dy**2)**0.5 / max * 10;
       obj['id0'].picture.innerHTML = Math.round(h);
    }    
}

document.onmousedown = function(event){
    if((!pause) && (typeof(obj['id0'])!='undefined')){
        obj['id1'].picture.classList.remove('weapon_anim');
        setTimeout(()=> obj['id1'].picture.classList.add('weapon_anim'),0);
        f_creat_obj('c_ally',1500,['ally','bullet'],obj['id1'].x,obj['id1'].y,{alpha:obj['id1'].alpha,сместить:obj['id1'].h/2,dw:1/1.5,dh:1/1.5,музыка:'audio/round_numbers/tomat1.mp3',txt:obj['id0'].picture.innerHTML});
    } 
}