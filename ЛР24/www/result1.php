<?php
// Используем $_POST, так как метод формы - POST
if (isset($_POST['user_name']) && isset($_POST['user_age']) && isset($_POST['user_salary'])) {
    $name = htmlspecialchars($_POST['user_name']);
    $age = (int)$_POST['user_age'];
    $salary = (int)$_POST['user_salary'];
    
    echo "<h2>Полученные данные:</h2>";
    echo "Имя: " . $name . "<br>";
    echo "Возраст: " . $age . " лет<br>";
    echo "Зарплата: " . $salary . " руб.<br>";
} else {
    echo "Форма не была отправлена или данные отсутствуют.";
}
?>