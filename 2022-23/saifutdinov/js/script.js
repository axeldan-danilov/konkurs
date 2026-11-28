var i=0;
var sum=0;
var k=0;

next_vopros(i);
function next_vopros(n){

	test.innerHTML='';
	let div1 = document.createElement('div');
	test.appendChild(div1);
	
	let p1 = document.createElement('p');
	p1.innerHTML = around_the_world100[n].v1;
	div1.appendChild(p1);
	
	let input1 = document.createElement('input');
	input1.getAttribute('id','input1');
	div1.appendChild(input1);
}

next_vopros2(i);
function next_vopros2(n){

	test2.innerHTML='';
	let div2 = document.createElement('div');
	test2.appendChild(div2);
	
	let p2 = document.createElement('p');
	p2.innerHTML = around_the_world200[n].v2;
	div2.appendChild(p2);
	
	let input2 = document.createElement('input');
	input2.getAttribute('id','input2');	
	div2.appendChild(input2);
}

next_vopros3(i);
function next_vopros3(n){

	test3.innerHTML='';
	let div3 = document.createElement('div');
	test3.appendChild(div3);
	
	let p3 = document.createElement('p');
	p3.innerHTML = around_the_world300[n].v3;
	div3.appendChild(p3);
	
	let input3 = document.createElement('input');
	input3.getAttribute('id','input3');	
	div3.appendChild(input3);
}

next_vopros4(i);
function next_vopros4(n){

	test4.innerHTML='';
	let div4 = document.createElement('div');
	test4.appendChild(div4);
	
	let p4 = document.createElement('p');
	p4.innerHTML = around_the_world400[n].v4;
	div4.appendChild(p4);
	
	let input4 = document.createElement('input');
	input4.getAttribute('id','input4');
	div4.appendChild(input4);
}

next_vopros5(i);
function next_vopros5(n){

	test5.innerHTML='';
	let div5 = document.createElement('div');
	test5.appendChild(div5);
	
	let p5 = document.createElement('p');
	p5.innerHTML = around_the_world500[n].v5;
	div5.appendChild(p5);
	
	let input5 = document.createElement('input');
	input5.getAttribute('id','input5');
	div5.appendChild(input5);
}

function k1(){
	let inputs = document.querySelectorAll('#test input');
	inputs[0].classList.remove('correct');
		inputs[0].classList.remove('incorrect');
	if ((around_the_world100[i].po1.indexOf(inputs[0].value)>=0)&&(inputs[0].value!='')) {
		sum+=(around_the_world100[i].o1[k]);
		console.log(sum);		
		inputs[0].classList.add('correct');
	}else{
		//неправильный ответ
		inputs[0].classList.add('incorrect');
	}
	console.log(i);
		if(i<around_the_world100.length-1){
			sum=(sum+100);
		}else{
			//конец теста
		}
	}

function k2(){
		let inputs = document.querySelectorAll('#test input');
			inputs[0].classList.remove('correct');
				inputs[0].classList.remove('incorrect');
			if ((around_the_world200[i].po2.indexOf(inputs[0].value)>=0)&&(inputs[0].value!='')) {
				sum+=(around_the_world200[i].o2[k]);
				console.log(sum);		
				inputs[0].classList.add('correct');
			}else{
				//неправильный ответ
				inputs[0].classList.add('incorrect');
			}
			console.log(i);
				if(i<around_the_world200.length-1){
					i++;
					setTimeout(() => next_vopros2(i),1000);
				}else{
					//конец теста
				}	


}

function k3(){
	let inputs = document.querySelectorAll('#test input');
	inputs[0].classList.remove('correct');
		inputs[0].classList.remove('incorrect');
	if ((around_the_world300[i].po3.indexOf(inputs[0].value)>=0)&&(inputs[0].value!='')) {
		sum+=(around_the_world300[i].o3[k]);
		console.log(sum);		
		inputs[0].classList.add('correct');
	}else{
		//неправильный ответ
		inputs[0].classList.add('incorrect');
	}
	console.log(i);
		if(i<around_the_world300.length-1){
			i++;
			setTimeout(() => next_vopros3(i),1000);
		}else{
			//конец теста
		}	
}

function k4(){
	let inputs = document.querySelectorAll('#test input');
	inputs[0].classList.remove('correct');
		inputs[0].classList.remove('incorrect');
	if ((around_the_world400[i].po4.indexOf(inputs[0].value)>=0)&&(inputs[0].value!='')) {
		sum+=(around_the_world400[i].o4[k]);
		console.log(sum);		
		inputs[0].classList.add('correct');
	}else{
		//неправильный ответ
		inputs[0].classList.add('incorrect');
	}
	console.log(i);
		if(i<around_the_world400.length-1){
			i++;
			setTimeout(() => next_vopros4(i),1000);
		}else{
			//конец теста
		}	
}
function k5(){
	let inputs = document.querySelectorAll('#test input');
	inputs[0].classList.remove('correct');
		inputs[0].classList.remove('incorrect');
	if ((around_the_world500[i].po5.indexOf(inputs[0].value)>=0)&&(inputs[0].value!='')) {
		sum+=(around_the_world500[i].o5[k]);
		console.log(sum);		
		inputs[0].classList.add('correct');
	}else{
		//неправильный ответ
		inputs[0].classList.add('incorrect');
	}
	console.log(i);
		if(i<around_the_world500.length-1){
			i++;
			setTimeout(() => next_vopros5(i),1000);
		}else{
			//конец теста
		}	
}