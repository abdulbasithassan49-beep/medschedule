<?php

mysqli_report(MYSQLI_REPORT_OFF);

$host = getenv("DB_HOST");
$dbname = getenv("DB_NAME");
$username = getenv("DB_USER");
$password = getenv("DB_PASSWORD");

if (!$host || !$dbname || !$username || $password === false) {
    error_log("Database environment variables are missing.");
    http_response_code(500);
    exit("Database configuration error.");
}

$conn = new mysqli($host, $username, $password, $dbname);

if ($conn->connect_error) {
    error_log("Database connection failed: " . $conn->connect_error);
    http_response_code(500);
    exit("Unable to connect to the database.");
}
?>