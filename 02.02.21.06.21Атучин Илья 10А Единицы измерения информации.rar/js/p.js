function readMore(){
    var dots=document.getElementById('dots');
    var more=document.getElementById('more');
    var btn=document.getElementById('btn');
    if (dots.style.display === 'none') {
        dots.style.display='inline';
        btn.innerHTML='Подробнее';
        more.style.display='none';
    } else{
        dots.style.display='none';
        btn.innerHTML='Скрыть';
        more.style.display='inline';
    }

}

function readMoree(){
    var dot=document.getElementById('dot');
    var moree=document.getElementById('moree');
    var dtn=document.getElementById('dtn');
    if (dot.style.display === 'none') {
        dot.style.display='inline';
        dtn.innerHTML='Читать';
        moree.style.display='none';
    } else{
        dot.style.display='none';
        dtn.innerHTML='Скрыть';
        moree.style.display='inline';
    }

}