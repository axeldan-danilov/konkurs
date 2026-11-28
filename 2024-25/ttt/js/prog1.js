// let mas_id=['1', '30', '16'];
// f_post_json_ajax_mysql('../php/count.php','mas_id='+JSON.stringify(mas_id),'0');
f_post_json_ajax_mysql('php/find_ingr.php','','find_ingr');
function f_result_mysql(resp,n){
    if (typeof(resp)!='undefined'){
        switch(n){
            case 'add_recipe':
                console.log(resp);
                break;
            case 'add_ingr':
                console.log(resp);
                if(resp.length>0){
                    if(resp[0]) {
                        alert('Ингридиент добавлен');
                    }else{
                        alert('Такой ингридиент уже сужествует');
                    }
                }else{
                    alert('Не удалось добавить');
                }
                break;
            case 'find_CompRecipe':
                console.log(resp);
                screen6.hidden = false;
                screen7.innerHTML = '';
                for(let value of resp){
                    let d0 = document.createElement('div');
                    d0.className = 'd2';
                    d0.textContent = value.name +': '+ value.portion;
                    screen7.appendChild(d0);
                }
                break;
            case 'find_recipe':
                if(resp) resp = resp.sort((a,b)=>b.k-a.k);
                console.log(resp);
                screen5.innerHTML = '';
                for(let value of resp){
                    let d0 = document.createElement('div');
                    d0.onclick = function(event){
                        console.log(ph1)
                        ph1.style.background = `url(${value.photo}) no-repeat center/cover`;
                        head_.innerHTML = value.name + '</br> Количество порций: ' + value.p_amount;
                        f_post_json_ajax_mysql('php/find_CompRecipe.php','r_id='+value.r_id,'find_CompRecipe');
                    
                    }
                    d0.className = 'c1';
                    screen5.appendChild(d0);
                        let d1 = document.createElement('div');
                        d1.className = 'd1';
                        d1.style.background = `url(${value.photo}) no-repeat center/cover`;
                        d0.appendChild(d1);
                        let d2 = document.createElement('div');
                        d2.className = 'd2';
                        d2.textContent = value.name;
                        d0.appendChild(d2);
                        let d3 = document.createElement('div');
                        d3.className = 'd2';
                        d3.textContent = 'Количество порций: ' + value.p_amount;
                        d0.appendChild(d3);
                }
            break;
            case 'find_ingr':
                for(let value of resp){
                    let d1=document.createElement('div');
                    d1.className='b1';
                    d1.textContent=value.name;
                    d1.setAttribute('id', value.id);
                    d1.setAttribute('onclick', 'f_onclick(event)');
                    a2.appendChild(d1);
                }
                break;
        }
    }
}
function f_onclick(event){
    let id=event.currentTarget.getAttribute('id');
    let d1=document.createElement('div');
    d1.className='b1';
    d1.textContent=event.currentTarget.textContent;
    d1.setAttribute('id', id);
    d1.setAttribute('onclick', 'f_onclick1(event)');
    a3.appendChild(d1);
    let t = document.createElement('input');
    t.type = 'text';
    t.className = 't1';
    t.setAttribute('id',id);
    a3.appendChild(t);
    event.currentTarget.remove();
}

function f_onclick1(event){
    let id=event.currentTarget.getAttribute('id');
    let d1=document.createElement('div');
    d1.className='b1';
    d1.textContent=event.currentTarget.textContent;
    d1.setAttribute('id', id);
    d1.setAttribute('onclick', 'f_onclick(event)');
    a2.appendChild(d1);
    event.currentTarget.remove();
}

function f_find(event){
    let mas_find=[];
    let find=a3.getElementsByClassName('b1');
    for(let value of find){
        mas_find.push(value.getAttribute('id'));
    }
    let data_storage='mas_recipe='+JSON.stringify(mas_find);
    console.log(data_storage)
    f_post_json_ajax_mysql('php/count.php', data_storage, 'find_recipe');
}