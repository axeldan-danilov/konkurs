let obj = [];
let count = 0;
let i = 0; //номер вопроса
let point=0;
let time=0;
let level = strGET['level'];
let max_point=0;

for(let i of q){
    console.log(i[0]);
}

function next_q(){
    let g=Math.random()*360;
    if(i>=q[level].length){
        alert('ваш результат '+point);
        if(point/max_point>=0.9){
            kubok3.hidden=false;
        }else if(point/max_point>=0.7){
            kubok2.hidden=false;
        }else if(point/max_point>=0.5){
            kubok.hidden=false;
        }
    }else{
        div_q.innerHTML = q[level][i][0];
        for(let value of q[level][i][1]){
            max_point++;
            f_creat_obj('c_m1',0,['c_true','all'],window.innerWidth/2,window.innerHeight/2,{txt:value,alpha:g});
            g=g+37;
        }
        for(let value of q[level][i][2]){
            f_creat_obj('c_m1',0,['c_false','all'],window.innerWidth/2,window.innerHeight/2,{txt:value,alpha:g});
            g=g+37;
        }
        i++;
    }
  
}

drow();
function drow(){
    for(let key in obj){
        obj[key].f0();
        obj[key].f1();
    } 
    
    if(time%1400==0){
        for(let i in obj) obj[i].удалить_объект();
        next_q();
    }
    
    time++;
    requestAnimationFrame(drow);
}

function f_click(event){
    let id = event.currentTarget.getAttribute('id');
    let c_name = event.currentTarget.className;
    console.log(c_name);
    if(c_name.indexOf('c_true')>=0){
        point++;
        f_creat_obj('c0',1000,[], obj[id].x, obj[id].y,{txt:'+1',color:'yellow'});
    }else  if(c_name.indexOf('c_false')>=0){
        point--;
        f_creat_obj('c0',1000,[], obj[id].x, obj[id].y,{txt:'-1',color:'red'});
    }
    schet.innerHTML = point;
    obj[id].удалить_объект();
}

function f_schet(event){
    let x = event.clientX;
    let y = event.clientY;
    f_creat_obj('c0',1000,[],x,y,{txt:'рано'});
}