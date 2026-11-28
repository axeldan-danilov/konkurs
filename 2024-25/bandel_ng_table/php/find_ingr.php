<?php
header('Access-Control-Allow-Origin: *');
include 'connect_user.php';
$mas = Array();
$res = mysqli_query($link, "SELECT * FROM ingr");
while($row = mysqli_fetch_assoc($res)){
    $mas[] = $row;
}
echo json_encode($mas);
?>
