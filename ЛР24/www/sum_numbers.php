<?php
// Проверяем, была ли форма отправлена методом POST, и установлены ли все переменные
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['num1']) && isset($_POST['num2']) && isset($_POST['num3'])) {
    // Получаем числа и преобразуем их в целые
    $num1 = (int)$_POST['num1'];
    $num2 = (int)$_POST['num2'];
    $num3 = (int)$_POST['num3'];
    
    // Рассчитываем сумму
    $sum = $num1 + $num2 + $num3;
    
    // Выводим результат
    echo "<h2>Сумма чисел: " . $sum . "</h2>";
}
?>

<form action="" method="POST"> <label for="num1">Число 1:</label>
    <input type="number" name="num1" required><br><br>
    
    <label for="num2">Число 2:</label>
    <input type="number" name="num2" required><br><br>
    
    <label for="num3">Число 3:</label>
    <input type="number" name="num3" required><br><br>
    
    <input type="submit" value="Суммировать">
</form>