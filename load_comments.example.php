<?php
$servername = "localhost";
$username = "your_db_username";   // ← fill this in
$password = "your_db_password";   // ← fill this in
$dbname = "ecole_formation";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die("La connexion a échoué : " . $conn->connect_error);
}

$sql = "SELECT email, comment FROM comments";
$result = $conn->query($sql);

$comments = [];
if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        $comments[] = $row;
    }
}

echo json_encode($comments);
$conn->close();
?>
