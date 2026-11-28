function f_new_ingr(){
    f_post_json_ajax_mysql('php/add_ingr.php','name_ingr='+name_ingr.value,'add_ingr');
}

function f_new_recipe(){
    let mas_find=[];
    let mas_find1=[];
    let find=a3.getElementsByClassName('b1');
    for(let value of find){
        mas_find.push(value.getAttribute('id'));
    }
    let find1=a3.getElementsByClassName('t1');
    /* for(let value1 of find1){
        mas_find1.push({k:value1.getAttribute('id'),v: value1.value});
    } */
    let data_storage='mas_recipe='+JSON.stringify(mas_find);
    //data_storage += '&mas_recipe_value='+JSON.stringify(mas_find1);
    data_storage += "&name_recipe="+ name_recipe.value;
    data_storage += "&count_recipe="+ count_recipe.value;
    data_storage += "&photo_recipe="+ photo_recipe.value;
    console.log(data_storage);
    f_post_json_ajax_mysql('php/add_recipe.php',data_storage,'add_recipe');
}