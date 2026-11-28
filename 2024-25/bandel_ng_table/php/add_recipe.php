<?php
include 'connect_user.php';
$mas = Array();
$post_mas=json_decode( $_POST['mas_recipe']);
/* $mas_recipe_value=json_decode( $_POST['mas_recipe_value']);
$mas[]=1; */

mysqli_query($link, "INSERT INTO recipe (name,p_amount,photo) VALUES ('$_POST[name_recipe]','$_POST[count_recipe]','$_POST[photo_recipe]')");
$last_id = mysqli_insert_id($link);
$mas[] = $last_id;

/* if($last_id>0){
    //$res = mysqli_query($link, "SELECT id FROM recipe ");
    foreach ($post_mas as $value){        
        $k = $mas_recipe_value[$value];
        $mas[] = $k;
        mysqli_query($link, "INSERT INTO comp (r_id,i_id,portion) VALUES ('$last_id','$value','')");
    }
    $mas[] = 1;
} */

echo json_encode($mas);
?>
