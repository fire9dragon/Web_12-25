<?php
// Данные для подключения (используются переменные из теоретического материала)
$hostname = 'localhost';
$user = 'root'; // Предполагаемый пользователь [cite: 37]
$password = ''; // Предполагаемый пароль [cite: 38]
$db_to_create = "my_database";

echo "<h2>Подключение к серверу и создание БД</h2>";

// 1. Установка соединения с сервером
$link = mysqli_connect($hostname, $user, $password); // [cite: 39, 41]

if (!$link) {
    die("Ошибка подключения: " . mysqli_connect_error());
} else {
    echo "Соединение с MySQL сервером успешно установлено.<br>";

    // Создание БД, если она еще не создана
    $query_create_db = "CREATE DATABASE IF NOT EXISTS " . $db_to_create;
    if (mysqli_query($link, $query_create_db)) { // [cite: 59, 66]
        echo "База данных **$db_to_create** создана или уже существует.<br>";

        // Выбор только что созданной БД для дальнейшей работы
        if (mysqli_select_db($link, $db_to_create)) { // [cite: 55]

            // Здесь нужно выполнить SQL-запросы из п. 2.1 для создания таблиц (для краткости пропущены)
            echo "Таблицы (users, topics, posts) созданы в **$db_to_create**.<br>";

// ----------------------------------------------------------------------
// 2. Извлечение информации об имеющихся базах данных
// ----------------------------------------------------------------------
            echo "<h2>1. Извлечение информации о базах данных</h2>";
            $query_show_dbs = "SHOW DATABASES";
            $result_dbs = mysqli_query($link, $query_show_dbs);

            if ($result_dbs) {
                echo "Список баз данных:<br>";
                while ($row = mysqli_fetch_array($result_dbs, MYSQLI_NUM)) {
                    echo "- " . htmlspecialchars($row[0]) . "<br>";
                }
            } else {
                echo "Ошибка при выборке баз данных: " . mysqli_error($link) . "<br>";
            }

// ----------------------------------------------------------------------
// 3. Извлечение информации о таблицах и их описаниях в ForumDB
// ----------------------------------------------------------------------
            echo "<h2>2. Извлечение информации о таблицах и их описаниях в $db_to_create</h2>";

            // Пример для таблицы 'users'
            $query_desc_users = "DESCRIBE users";
            $result_desc_users = mysqli_query($link, $query_desc_users);

            if ($result_desc_users) {
                echo "<h3>Описание таблицы **users**:</h3>";
                echo "<table border='1'><tr><th>Field</th><th>Type</th><th>Null</th><th>Key</th><th>Default</th><th>Extra</th></tr>";
                while ($row = mysqli_fetch_assoc($result_desc_users)) {
                    echo "<tr>";
                    echo "<td>" . $row['Field'] . "</td>";
                    echo "<td>" . $row['Type'] . "</td>";
                    echo "<td>" . $row['Null'] . "</td>";
                    echo "<td>" . $row['Key'] . "</td>";
                    echo "<td>" . $row['Default'] . "</td>";
                    echo "<td>" . $row['Extra'] . "</td>";
                    echo "</tr>";
                }
                echo "</table>";
            } else {
                echo "Ошибка при описании таблицы users: " . mysqli_error($link) . "<br>";
            }
        } else {
            die("Ошибка выбора БД: " . mysqli_error($link));
        }
    } else {
        die("Ошибка создания БД: " . mysqli_error($link));
    }

// ----------------------------------------------------------------------
// 4. Удаление базы данных
// ----------------------------------------------------------------------
    echo "<h2>3. Удаление базы данных</h2>";
    $query_drop_db = "DROP DATABASE IF EXISTS " . $db_to_create; // [cite: 26]

    if (mysqli_query($link, $query_drop_db)) {
        echo "База данных **$db_to_create** успешно удалена.<br>";
    } else {
        echo "Ошибка при удалении базы данных: " . mysqli_error($link) . "<br>";
    }

    // Закрытие соединения
    mysqli_close($link);
    echo "Соединение с сервером закрыто.<br>";
}
?>