<?php
include "connect_user.php";

$data = array();
$codeRoom = $_POST['code'];
$userId = $_COOKIE['id'];

$res = mysqli_query($link, "SELECT play.id FROM createRoom, play WHERE code = '$codeRoom' and createRoom.id = play.createId and play.userId = '$userId'");

while ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
}

echo json_encode($data)

?>