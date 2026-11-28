let obj = [];
let count = 0;
let i = 0;
let points = 0;
let time = 0;
let speed = 0.1;
let t = 0;
let level = strGET['level'];
level = parseInt(level);


function next_q(){
    if(i>=q.length){
        end_d2.innerHTML="Вы набрали "+points+" очков!";
        end_d.hidden=false;
        to_menu.hidden=true;
    }else{
        div_q.innerHTML = q[i][0];
        for(let value of q[i][1]) f_creat_obj('c_answer',0,['c_true'],
        Math.random()*window.innerWidth,Math.random()*300-300,{txt:value});
        for(value of q[i][2]) f_creat_obj('c_answer',0,['c_false'],
        Math.random()*window.innerWidth,Math.random()*300-300,{txt:value});
        i++;
        to_menu.hidden=false;
    }
}

if(level == 1) speed = 1;
if(level == 2) speed = 2;
if(level == 3) speed = 2;
if(level == 3) t = 1;
console.log(speed);
for(let i of q){
    console.log(i[0]);
}



function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
    console.log(c_name);
    if(c_name.indexOf("c_true")>=0){
        points++;
        f_creat_obj("c_pontsplus",1000,["pointsplus"],obj[id].x,obj[id].y,{dh: 1/2,dw: 1/2,txt: "+1",color: "lime"});
    }else{
        points--;
        f_creat_obj("c_pontsplus",1000,["pointsplus"],obj[id].x,obj[id].y,{dh: 1/2,dw: 1/2,txt: "-1",color: "red"});
    }
    pointsdif.innerHTML=points;
    obj[id].удалить_объект();
}

drow();
function drow(){
    for(let value in obj){
        obj[value].f0();
        obj[value].f1();
    }
    if(time%600==0){
        for(let i in obj) obj[i].удалить_объект();
        next_q();
    }
    time++;
    

    requestAnimationFrame(drow);
}