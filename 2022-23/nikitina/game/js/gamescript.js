    	
                var questions = new Array (
                'структура нейронных слоев', 
                'нейросеть моделирует работу', 
                'маленькие искусственные человечки',
                'изобретатель первых пишущих машин',
                'первый символьный язык обработки списков',
                'искусственный интеллект для игры в шахматы', 
                'отдельная вычислительная единица в ИИ',
                'итоговое решение, которое нельзя проанализировать', 
                'голосовой помощник',
                'набор определенных алгоритмов', 
                'совместная работа человека и ИИ',
                'наука о разработке алгоритмов',
                'порядок системы операций',
                'биологические, искусственные или формальные системы',
                'появление ИИ в России', 
                'сферы использования ИИ') 
                var answers = new Array   (
                'архитектурная модель', 'нервной системы', 'гаммункулы', 'Фридрих фон Кнаус', 'ИПЛ1', '«Логик-Теоретик»', 'нейрон', 'черный ящик', 'Алиса', 'искусственный интеллект', 'цифровой кентавр', 'машинное обучение', 'алгоритм', 'интеллектуальные системы', '1960-ые','все сферы жизни')

    	    	for (var i=0;i<10000;i++)	{ //10000 раз перемешиваем
    	    		var first = Math.floor(Math.random(1)*15)
    	    		var second = Math.floor(Math.random(1)*15)
    	    		var temp1 = questions[first]
    	    		questions[first] = questions[second]
    	    		questions[second] = temp1
    	    		var temp2 = answers[first]
    	    		answers[first] = answers[second]
    	    		answers[second] = temp2
    	    	}
    	    	var united = new Array() //общий массив с 6 парами
    	    	for (var i=0;i<6;i++) 
    	    		united.push(questions[i],answers[i]) //+ пары
    	    	for (var i=0;i<10000;i++)	{ //10000 раз перемешиваем
    	    		var first = Math.floor(Math.random(1)*12)
    	    		var second = Math.floor(Math.random(1)*12)
    	    		var temp1 = united[first]
    	    		united[first] = united[second]
    	    		united[second] = temp1
    	    	}

function main(id0) {
    	    		count++
    	    		if (count==1) {    	    			
    	    			document.getElementById(id0).style.backgroundImage='radial-gradient( white, rgba(10,125,0,.9))'
    	    			try1=document.getElementById(id0).innerHTML
    	    			id1=id0 
    	    		}
					if (count==2) {
    	    			try2=document.getElementById(id0).innerHTML
    	    			var right = false
    	    			for (var k=0;k<6;k++)	{
    	    				if ((try1==questions[k] && try2==answers[k])||(try2==questions[k] && try1==answers[k]) )
    	    						right = true
    	    				}
    	    			if (right==true) {
    	    				document.getElementById(id0).style.backgroundImage='radial-gradient( white, rgba(10,125,0,.9))'
    	    				document.getElementById(id0).className += " hidden"
    	    				document.getElementById(id1).className += " hidden"
                            good++
                            if (good==6) {
                                document.getElementById('pan0').className = " panel"
                                document.getElementById('pan0').innerHTML='Поздравляем! <br>Вы прошли игру<br>'
                            }
    	    			}
                        else {
                            document.getElementById(id1).style.backgroundImage='radial-gradient( white, rgba(190,225,255,0.9))'
                            if (id1!=id0)
                            bad++   
                        }
                        count=0
                        document.getElementById('r').innerHTML=good
                        document.getElementById('w').innerHTML=bad
                        document.getElementById('res').innerHTML=
                        Math.round(good/(good+bad+0.0000001)*100)+'%'
    	    		}
}