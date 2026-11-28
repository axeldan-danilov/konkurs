<?php
include 'connect_user.php';
$mas = Array();
$post_mas=json_decode( $_POST['mas_recipe']);
$req = '';
foreach ($post_mas as $value){
    $req= $req." i_id='".$value."' or" ;
}
$req= rtrim($req, " or");
$res = mysqli_query($link, "SELECT r_id, count(i_id) as count1 FROM comp WHERE ".$req." GROUP BY r_id");
while($row = mysqli_fetch_assoc($res)){
    $res1 = mysqli_query($link, "SELECT count(i_id) as count2 FROM comp WHERE r_id='$row[r_id]'");
    if($row1 = mysqli_fetch_assoc($res1)){
        $k = $row['count1'] / $row1['count2'];
    }   
    $res2 = mysqli_query($link, "SELECT * FROM recipe WHERE id='$row[r_id]'");
    if($row2 = mysqli_fetch_assoc($res2)){
        $row['name'] = $row2['name'];
        $row['photo'] = $row2['photo'];
        $row['p_amount'] = $row2['p_amount'];
    } 
    $row['k'] = $k;    
    $mas[] = $row;
}
echo json_encode($mas);
?>
