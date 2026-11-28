function f_mas_zad(i){
    let mas_zad = [
        {
        title: ['Елка','Мешок подарков','Посох'],
        figura: ['Треугольник','Круг','Отрезок'],
        class_obj: ['treug','krug','otrez'],
        naxtLevel: 'Отлично! Первый уровень пройден! Ты помог Деду Морозу собраться перед новым годом. Впереди у него много работы, ведь нужно изготовить подарки. Твоя задача выбирать игрушки, которые больше похожи на геометрические фигуры. Я уверен, у тебя все получится.'
        },
        {
        title: ['Елка','Квадратная игрушка','Коробка с конфетами','Овальная игрушка'],
        figura: ['Треугольник','Квадрат','Прямоугольник','Овал'],
        class_obj: ['treug','kyub','pramoygolnik','owal'],
        naxtLevel: 'Очень хорошо! Дедушка мороз теперь с подарками и готов их дарить. Но елочка у дедушки не наряжена и он очень расстроен. Давай поможем ему ее нарядить. Твоя задача выбирать игрушки, которые больше похожи на геометрические фигуры. Я уверен, у тебя все получится.'
        },
        {
        title: ['Елка','Мешок подарков','Игрушка ромб','Игрушка трапеция','Игрушка квадрат'],
        figura: ['Треугольник','Круг','Ромб','Трапеция','Квадрат'],
        class_obj: ['treug','krug','romb','posst','kyub'],
        naxtLevel: 'Отлично! Дедушка Мороз очень доволен! Теперь можно украшать елочку. Твоя задача выбирать игрушки, которые больше похожи на геометрические фигуры. Я уверен, у тебя все получится.'
        },
        {
        title: ['Елка','Мешок подарков','Игрушка ромб','Игрушка трапеция','Игрушка квадрат','Овальная игрушка'],
        figura: ['Треугольник','Круг','Ромб','Трапеция','Квадрат','Овал'],
        class_obj: ['treug','krug','romb','posst','kyub','owal'],
        naxtLevel: 'Отлично! Все готово! Мы можем встречать Новый год!'
        }
    ];

    if(i < mas_zad.length){
    
        let len = mas_zad[i].title.length;
        let mid = mas_zad[i].title.length/2;
        let otn = mid/len;

        for(let key in mas_zad[i].title){
            let pos_X = (parseInt(key)+1-mid-0.5)/10+otn;
            f_creat_obj('c0',0,['zadanie'],window.innerWidth*pos_X,window.innerHeight*0.9,{dw:2,dh:2,txt:mas_zad[i].figura[key],otvet:mas_zad[i].class_obj[key]});
        }

        let time1 = time;
        let timerId = setInterval(function(){
            if(!pause && time>time1+200){
                time1 = time;
                let r = Math.trunc(Math.random()*len);
                f_creat_obj('c_opponent',0,['opponent',mas_zad[i].class_obj[r]],-100,window.innerHeight*(Math.random()*0.4+0.25),{dw:2,dh:2,alpha:0,otvet:mas_zad[i].class_obj[r],title:mas_zad[i].title[r]});
            }
            if(ball>=20){   
                clearInterval(timerId);             
                playsound('audio/one.mp3');
                setTimeout(()=>{
                    time_preloader = Date.now();
                    audio_fon.pause();
                    pause=true;
                    preloader.className = 'personaj';
                    preloader.hidden = false; 
                    preloader.innerHTML = mas_zad[i].naxtLevel;
                },2000);
            }
        },1000);
    }else{
        audio_fon.pause();
        pause=true;
        preloader.className = 'personaj';
        preloader.hidden = false; 
        preloader.innerHTML = 'Это победа!!! Ты большой молодец, ты помог Деду Морозу подготовитсья к Новому Году!!!';
    }
}