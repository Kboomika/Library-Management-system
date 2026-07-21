<?php
session_start();
include "db.php";

if(isset($_POST['login'])){

    $username = $_POST['username'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM admin
            WHERE username='$username'
            AND password='$password'";

    $result = $conn->query($sql);

    if($result->num_rows > 0){

        $_SESSION['admin']=$username;

        header("Location: ../dashboard.html");

    }else{

        echo "<script>
        alert('Invalid Username or Password');
        window.location='../login.html';
        </script>";

    }

}

?>