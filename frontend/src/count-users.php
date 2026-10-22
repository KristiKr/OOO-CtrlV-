<?php
session_start();

// Считаем количество активных сессий (файлов сессий в папке хранения)
// В реальной системе лучше использовать базу данных
$count = 0;
$sessionFiles = glob(session_save_path() . '/sess_*'); // Предполагаем формат имен файлов
foreach ($sessionFiles as $file) {
    if (is_file($file)) {
        $count++;
    }
}

echo "Сейчас на сайте: " . $count . " человек";
?>
