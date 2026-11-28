<?php
include "connect_user.php";

$data = array();

$arr = $_POST['array'];
$id = $_COOKIE['id'];

$res = mysqli_query($link,"SELECT code FROM createRoom WHERE userId = '$id'");

while ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
}

echo json_encode($data);
?>
