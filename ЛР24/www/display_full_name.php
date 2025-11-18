<?php
// Используем $_GET, как и в Задании 2 для демонстрации
if (isset($_GET['surname']) && isset($_GET['name']) && isset($_GET['patronymic'])) {
    $surname = htmlspecialchars($_GET['surname']);
    $name = htmlspecialchars($_GET['name']);
    $patronymic = htmlspecialchars($_GET['patronymic']);
    
    echo "<h2>Введенные данные:</h2>";
    echo "Фамилия: " . $surname . "<br>";
    echo "Имя: " . $name . "<br>";
    echo "Отчество: " . $patronymic . "<br>";
    echo "Полное имя: **" . $surname . " " . $name . " " . $patronymic . "**";
} else {
    echo "Данные не получены.";
}
?>