<?php
include "connect_user.php";

$data = array();
$codeRoom = $_POST['code'];
$userId = $_COOKIE['id'];

$res = mysqli_query($link, "SELECT id FROM createRoom WHERE code = '$codeRoom' and userId = '$userId'");

while ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
}

echo json_encode($data)

?>