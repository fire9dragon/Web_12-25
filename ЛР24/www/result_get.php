<?php
// Данные будут в $_GET, отобразятся в адресной строке
echo "<h2>Данные, отправленные методом GET:</h2>";
var_dump($_GET); 
echo "<br>Имя: " . htmlspecialchars($_GET['user_name_get']) . "<br>";
?>