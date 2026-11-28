let classS=prompt('Введите свой класс');
let FIO=prompt('Введите ФИО');
alert('Приветствуем тебя, '+FIO+'! Предлагаем тебе пройти тест для '+classS+' класса и проверить свои знания в рамках темы - Текстовые задачи.В конце теста будут контрольные вопросы, с помощью которрых ты сможешь получить свой процент знаний. Удачи! ');
let count=0;
let sum=0;
spisok_voprosov.innerHTML="";
for(let i in test){
    let b1=document.createElement("div");
    b1.setAttribute("index",i);
    b1.className="nom_voprosov";
    b1.innerHTML="Задача №"+(parseInt(i)+1);
    b1.setAttribute("onclick","f_readvopros(event)");
    spisok_voprosov.appendChild(b1);
}
spisok_voprosov.innerHTML+="<div style='clear:both;'></div>";
next_vopros(0);
function next_vopros(n){
    vopros.innerHTML=test[n].v;
    kartinka.style.backgroundImage = 'url('+test[n].img+')';
    all_otvets.innerHTML="";
    for(let i in test[n].o){
            let b3=document.createElement("div");
            b3.className="otvet";
            b3.setAttribute("index",i);
            b3.setAttribute("onclick","f_proverka(event)");
            b3.innerHTML=test[n].o[i];
            all_otvets.appendChild(b3);
    }
}

function f_readvopros(event){
    console.log(event.currentTarget.getAttribute("index"));
    count=parseInt(event.currentTarget.getAttribute("index"));
    next_vopros(count);
}
function f_proverka(event){
    let op=event.currentTarget.getAttribute("index");
    let po=test[count].po;
    console.log(event.currentTarget.getAttribute("index"));
    if(po==op){
        sum+=1;
        event.currentTarget.className="true_otvet";
    }else{
        sum+=0;
        event.currentTarget.className="false_otvet";
    }
    console.log('sum='+sum);
    if (count<test.length-1){
        count+=1;
        setTimeout(() => next_vopros(count), 1000);
    }else{
        //здесь конец теста
        count=0;
        alert('Молодец, ты прошел тест! Твой балл '+sum );
    
    }
    

}
