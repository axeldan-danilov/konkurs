function f_creat_obj(класс,время,имена_классов,x,y,s){
    eval("obj['id'+count] = new "+класс+"(count,"+время+");");
    for(let name of имена_классов) obj['id'+count].picture.classList.add(name);
    if (x!=0) obj['id'+count].x = x;
    if (y!=0) obj['id'+count].y = y;
    if (typeof(s.dw)!='undefined') obj['id'+count].w *= s.dw;
    if (typeof(s.dh)!='undefined') obj['id'+count].h *= s.dh;
    if (typeof(s.alpha)!='undefined') obj['id'+count].alpha = s.alpha
    if (typeof(s.сместить)!='undefined') obj['id'+count].вперед(s.сместить);
    if (typeof(s.txt)!='undefined') obj['id'+count].picture.innerHTML = s.txt;
    if (typeof(s.музыка)!='undefined') playsound(s.музыка);
    if (typeof(s.color)!='undefined') obj['id'+count].picture.style.color = s.color;
    if (typeof(s.speed)!='undefined') obj['id'+count].speed = s.speed;
    if (typeof(s.к_трения)!='undefined') obj['id'+count].к_трения = s.к_трения;
    if (typeof(s.bg)!='undefined') obj['id'+count].picture.style.background = 'url('+s.bg+') no-repeat center/cover fixed';
    if (typeof(s.bgcolor)!='undefined') {
        obj['id'+count].picture.style.backgroundColor = s.bgcolor;
        obj['id'+count].picture.style.borderColor = s.bgcolor;
    }
    if (typeof(s.otvet)!='undefined') obj['id'+count].otvet = s.otvet;
    if (typeof(s.направляющий)!='undefined') obj['id'+count].направляющий = s.направляющий;
    if (typeof(s.mas)!='undefined') obj['id'+count].mas = s.mas;
    if (typeof(s.title)!='undefined') obj['id'+count].picture.title = s.title;
    if (typeof(s.roller)!='undefined') obj['id'+count].roller = s.roller;
    if (typeof(s.hp)!='undefined') obj['id'+count].hp = s.hp;
    count++;
}

function playsound(src){
    let audio = new Audio(src);
    audio.play();
    audio.onended = function(){this.remove();}
}

function f_static_collision(имя_класса){
    let txt = 'false';
    let txt1 = 'false';
    let fon_collision = document.getElementsByClassName(имя_класса);
    for(let fon_col of fon_collision){
        let f = obj[fon_col.getAttribute('id')];
        txt += ' || ((('+f.x+'-obj2.x)**2+('+f.y+'-obj2.y)**2)**0.5<=('+f.w/2+'+obj2.w/2))';
        txt1 += ' || ((('+f.x+'-obj2.x)**2+('+f.y+'-obj2.y)**2)**0.5<='+f.w/2+')';
    }
    let статические_объекты = {
        столкнулся: function(obj2){
            if(eval(txt)){return true;}else{return false;}
        },
        наехал: function(obj2){
            if(eval(txt1)){return true;}else{return false;}
        }
    };
    return статические_объекты;
}

//получение GET-переменных
var strGET = window.location.search.replace( '?', '').split('&').reduce(
    function(p,e){
        var a = e.split('=');
        p[ decodeURIComponent(a[0])] = decodeURIComponent(a[1]);
        return p;
    },
    {}
);