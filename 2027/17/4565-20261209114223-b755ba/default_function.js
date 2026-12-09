function f_creat_obj(класс, время, имена_классов, x, y, s) {
    try {
        eval("obj['id'+count] = new " + класс + "(count," + время + ");");
        
        for(let name of имена_классов) {
            obj['id'+count].picture.classList.add(name);
        }
        
        if (x != 0) obj['id'+count].x = x;
        if (y != 0) obj['id'+count].y = y;
        
        if (s) {
            if (s.dw) obj['id'+count].w *= s.dw;
            if (s.dh) obj['id'+count].h *= s.dh;
            if (s.alpha) obj['id'+count].alpha = s.alpha;
            if (s.сместить) obj['id'+count].вперед(s.сместить);
            if (s.txt) obj['id'+count].picture.innerHTML = s.txt;
            if (s.fontSize) obj['id'+count].picture.style.fontSize = s.fontSize;
            if (s.value !== undefined) obj['id'+count].value = s.value;
            if (s.isCorrect !== undefined) obj['id'+count].isCorrect = s.isCorrect;
            if (s.colorClass) obj['id'+count].colorClass = s.colorClass;
        }
        
        count++;
    } catch (e) {
        console.error('Ошибка создания объекта:', e);
    }
}