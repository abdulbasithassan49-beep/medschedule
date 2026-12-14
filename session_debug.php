
<?php

session_start();

header("Content-Type: text/plain");

echo "Session ID: " . session_id() . "\n";

echo "Session Cookie: ";
echo $_COOKIE[session_name()] ?? "NOT FOUND";

echo "\n\nSession Data:\n";

print_r($_SESSION);

?>
