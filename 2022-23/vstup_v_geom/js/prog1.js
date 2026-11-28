let fio=prompt('Введите Фамилию');
alert('Здравствуйте, '+fio+'! Вам необходимо пройти тест по теме "Геометрические фигуры');

let count=0;
let sum=0;

function pod(){
    alert(test[count].podskazka);
    sum-=0.5;
}


spisok_voprosov.innerHTML="";
for(let i in test){
    let b1=document.createElement("div");
    b1.setAttribute("index",i);
    b1.className="nom_voprosov";
    b1.innerHTML="Вопрос №"+(parseInt(i)+1);
    b1.setAttribute("onclick","f_readvopros(event)");
    spisok_voprosov.appendChild(b1);
} 

spisok_voprosov.innerHTML+="<div style='clear:both;'></div>";
next_vopros(0);
function next_vopros(n){
    vopros.innerHTML=test[n].v;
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
    count=parseInt( event.currentTarget.getAttribute("index"));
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
        event.currentTarget.className="false_otvet";
    }
    console.log('sum='+sum);
    if (count<test.length-1){
        count+=1;
        setTimeout(() => next_vopros(count), 1000);
    }else{
        count=0;
    alert('Тест пройден. '+fio +'  получил оценку '+Math.round(sum));
    }
    
}