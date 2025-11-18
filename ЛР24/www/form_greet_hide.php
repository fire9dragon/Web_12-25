<?php
$user_name = '';

// Проверяем, была ли форма отправлена (т.е., $_POST['user_name'] установлен)
if (isset($_POST['user_name']) && !empty($_POST['user_name'])) {
    $user_name = htmlspecialchars($_POST['user_name']);
    
    // Если форма отправлена, выводим приветствие
    echo "<h2>Приветствуем, **" . $user_name . "**! Рады видеть вас. 👋</h2>";
    
} else {
    // Если форма не была отправлена (первый заход), выводим форму
?>
    <form action="" method="POST"> <label for="name">Введите ваше имя:</label>
        <input type="text" name="user_name" required><br><br>
        <input type="submit" value="Отправить">
    </form>
<?php 
}
?>