<?php
header('Access-Control-Allow-Origin: *');
include 'connect_user.php';
$mas = Array();
if(isset($_POST['name_ingr'])){
    $res = mysqli_query($link, "SELECT * FROM ingr WHERE name='$_POST[name_ingr]'");
    if(!$row = mysqli_fetch_assoc($res)){        
        $mas[] = mysqli_query($link, "INSERT INTO ingr (name) VALUES ('$_POST[name_ingr]')");
    }
}
echo json_encode($mas);
?>
