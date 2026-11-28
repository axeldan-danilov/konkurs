let cvs = document.getElementById("canvas");
let ctx = cvs.getContext("2d");
function f_loadtext(txt,x,ty){
    let len = 20;
    let h = 20;
    while (txt.length>length){
        ctx.font = "20px Arial";
        ctx.fillStyle = 'black';//цвет заливки
        ctx.textAlign = 'center';//выравнивание
        ctx.fillText (txt.substr(0, len), x, ty);
        ty+=h;
        txt = txt.substr (len , txt.length-len);
    } 
}
f_loadtext('ddffeegwggrggrft6iejofhyu7ytr',30,20);
f_loadtext('ddffeegwggrggrft6iejofhyu7ytr',300,200);

