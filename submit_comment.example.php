<?php
header('Content-Type: application/json');

$servername = "localhost";
$username = "your_db_username";   // ← fill this in
$password = "your_db_password";   // ← fill this in
$dbname = "ecole_formation";

$conn = new mysqli($servername, $username, $password, $dbname);

if ($conn->connect_error) {
    die(json_encode(['success' => false, 'error' => 'Connection failed: ' . $conn->connect_error]));
}

$data = json_decode(file_get_contents('php://input'), true);

if (isset($data['email']) && isset($data['comment'])) {
    $email = filter_var($data['email'], FILTER_VALIDATE_EMAIL);
    $comment = $conn->real_escape_string($data['comment']);

    if ($email && $comment) {
        $sql = "INSERT INTO comments (email, comment) VALUES ('$email', '$comment')";
        if ($conn->query($sql) === TRUE) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'error' => $conn->error]);
        }
    } else {
        echo json_encode(['success' => false, 'error' => 'Invalid input']);
    }
} else {
    echo json_encode(['success' => false, 'error' => 'Missing email or comment']);
}

$conn->close();
?>
