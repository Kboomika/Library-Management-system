<?php
include "db.php";

if(isset($_POST['issueBook'])){

$user_id=$_POST['user_id'];
$book_id=$_POST['book_id'];
$issue_date=$_POST['issue_date'];
$due_date=$_POST['due_date'];

$sql="INSERT INTO issue_books
(user_id,book_id,issue_date,due_date,status)

VALUES

('$user_id','$book_id','$issue_date','$due_date','Issued')";

if($conn->query($sql)==TRUE){

$conn->query("UPDATE books
SET available_copies=available_copies-1
WHERE book_id='$book_id'");

echo "<script>
alert('Book Issued Successfully');
window.location='../issuebook.html';
</script>";

}else{

echo $conn->error;

}

}

?>