<?php
include "connect_user.php";

$data = array();
$data2 = array();

$code = $_POST['code'];

$res = mysqli_query($link,"SELECT user.username FROM user, createRoom, play WHERE createRoom.code = '$code' and createRoom.id = play.createId and play.userId = user.id");
$res2 = mysqli_query($link, "SELECT user.username FROM user, createRoom WHERE createRoom.code = '$code' and createRoom.userId =  user.id");

while ($row = mysqli_fetch_assoc($res)) {
    $data[] = $row;
}

if ($row2 = mysqli_fetch_assoc($res2)) { 
    $data2[] = $row2;
}

$mergedData = array_merge($data2, $data);

echo json_encode($mergedData);
?>
