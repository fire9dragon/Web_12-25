<?php
// Данные будут в $_POST, не отобразятся в адресной строке
echo "<h2>Данные, отправленные методом POST:</h2>";
var_dump($_POST); 
echo "<br>Имя: " . htmlspecialchars($_POST['user_name_post']) . "<br>";
?>