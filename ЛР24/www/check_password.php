<?php
$correct_pass = '12345'; // Правильный пароль
$user_pass = '';

if (isset($_POST['user_pass'])) {
    $user_pass = $_POST['user_pass'];
    
    if ($user_pass === $correct_pass) { // Сравниваем пароли
        echo "<h2>Пароль введен **правильно**! ✅</h2>";
    } else {
        echo "<h2>Пароль введен **неправильно**! ❌</h2>";
    }
} else {
    echo "Пароль не был отправлен.";
}
?>