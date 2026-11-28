<?php
header('Access-Control-Allow-Origin: *');
include 'connect_user.php';
$mas = Array();
if(isset($_POST['r_id'])){
    $res = mysqli_query($link, "SELECT comp.portion as portion, ingr.name as name FROM ingr,comp WHERE comp.r_id='$_POST[r_id]' and comp.i_id=ingr.id");
    while($row = mysqli_fetch_assoc($res)){
        $mas[] = $row;
    }
}
echo json_encode($mas);
?>