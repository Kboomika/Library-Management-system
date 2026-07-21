<?php
include "db.php";

if(isset($_POST['returnBook'])){

$issue_id=$_POST['issue_id'];

$return_date=date("Y-m-d");

$conn->query("UPDATE issue_books
SET status='Returned',
return_date='$return_date'
WHERE issue_id='$issue_id'");

$result=$conn->query("SELECT book_id
FROM issue_books
WHERE issue_id='$issue_id'");

$row=$result->fetch_assoc();

$book_id=$row['book_id'];

$conn->query("UPDATE books
SET available_copies=available_copies+1
WHERE book_id='$book_id'");

echo "<script>
alert('Book Returned Successfully');
window.location='../returnbook.html';
</script>";

}

?>