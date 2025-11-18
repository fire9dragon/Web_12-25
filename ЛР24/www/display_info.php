<?php
if (isset($_POST['user_name']) && isset($_POST['user_age'])) {
    $name = htmlspecialchars($_POST['user_name']);
    $age = (int)$_POST['user_age'];
    
    echo "<h2>Здравствуйте, " . $name . "!</h2>";
    echo "Ваш возраст: " . $age . " лет.";
} else {
    echo "Данные не получены.";
}
?>