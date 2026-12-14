
<?php

session_start();

require "db.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: login.html");
    exit;
}

$matricNumber = trim($_POST["matric_number"] ?? "");
$password = $_POST["password"] ?? "";

if (empty($matricNumber) || empty($password)) {
    header("Location: login.html?error=empty");
    exit;
}

$stmt = $conn->prepare(
    "SELECT id, matric_number, full_name, email, phone, password
     FROM users
     WHERE matric_number = ?"
);

if (!$stmt) {
    exit("Something went wrong. Please try again.");
}

$stmt->bind_param("s", $matricNumber);
$stmt->execute();

$stmt->bind_result(
    $id,
    $userMatricNumber,
    $fullName,
    $userEmail,
    $phone,
    $hashedPassword
);

if ($stmt->fetch() && password_verify($password, $hashedPassword)) {

    $_SESSION["user_id"] = $id;
    $_SESSION["matric_number"] = $userMatricNumber;
    $_SESSION["full_name"] = $fullName;
    $_SESSION["email"] = $userEmail;

    $stmt->close();
    $conn->close();

    session_write_close();

    header("Location: dashboard.php");
    exit;
}

$stmt->close();
$conn->close();

header("Location: login.html?error=invalid");
exit;

?>
