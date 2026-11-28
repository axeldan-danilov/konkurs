function f_creat_obj(класс, время, имена_классов, x, y, s) {
    eval("obj['id'+count] = new "+класс+"(count,"+время+");");
    
    for(let name of имена_классов) {
        obj['id'+count].picture.classList.add(name);
    }
    
    if(x != 0) obj['id'+count].x = x;
    if(y != 0) obj['id'+count].y = y; 
    if(s?.dw) obj['id'+count].w *= s.dw;
    if(s?.dh) obj['id'+count].h *= s.dh;
    if(s?.alpha !== undefined) obj['id'+count].alpha = s.alpha;
    if(s?.сместить) obj['id'+count].вперед(s.сместить);
    
    if(s?.txt) {
        const span = document.createElement('span');
        span.textContent = s.txt;
        span.style.color = s.color || 'white';
        obj['id'+count].picture.appendChild(span);
    }
    count++;    
}