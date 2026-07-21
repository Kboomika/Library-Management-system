<?php
include "db.php";

if(isset($_POST['addBook'])){

    $book_no = $_POST['book_no'];
    $title = $_POST['title'];
    $author = $_POST['author'];
    $genre = $_POST['genre'];
    $language = $_POST['language'];
    $copies = $_POST['copies'];

    $sql = "INSERT INTO books
    (book_no,title,author,genre,language,copies,available_copies)

    VALUES

    ('$book_no','$title','$author','$genre','$language',
    '$copies','$copies')";

    if($conn->query($sql)==TRUE){

        echo "<script>
        alert('Book Added Successfully');
        window.location='../addbook.html';
        </script>";

    }else{

        echo "Error : ".$conn->error;

    }

}

$conn->close();

?>