<?php
include "db.php";

if(isset($_POST['addUser'])){

$name=$_POST['name'];
$phone=$_POST['phone'];
$email=$_POST['email'];
$address=$_POST['address'];

$sql="INSERT INTO users
(name,phone,email,address)

VALUES

('$name','$phone','$email','$address')";

if($conn->query($sql)==TRUE){

echo "<script>
alert('User Added Successfully');
window.location='../users.html';
</script>";

}else{

echo $conn->error;

}

}

?>