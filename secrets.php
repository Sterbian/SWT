<?php
// ========== secrets.php ==========
// ВСЕ секретные данные хранятся ТОЛЬКО в этом файле!
// Ничего не меняйте в JS - всё меняется здесь!

// Отключаем кэширование
header('Content-Type: application/json');
header('Cache-Control: no-cache, no-store, must-revalidate');
header('Pragma: no-cache');
header('Expires: 0');

// ===== ТВОИ СЕКРЕТНЫЕ ДАННЫЕ =====
// Меняй здесь сколько хочешь - в JS коде ничего не видно!

$config = [
    // ===== АДМИНКА =====
    // Логин и пароль для входа в панель администратора
    'admin' => [
        'login' => 'SWT',                    // <--- МЕНЯЙ ЗДЕСЬ
        'password' => 'Exterminatus',        // <--- МЕНЯЙ ЗДЕСЬ
        // Хэши генерируются автоматически, ничего не трогай!
        'login_hash' => hash('sha256', 'SWT'),
        'password_hash' => hash('sha256', 'Exterminatus')
    ],
    
    // ===== ПАСХАЛКИ =====
    // Добавляй новые хоть каждый день!
    'easter_eggs' => [
        // nobody - появляется кнопка Администратум
        'nobody' => [
            'word' => 'nobody',              // <--- МЕНЯЙ ЗДЕСЬ
            'hash' => hash('sha256', 'nobody'),
            'action' => 'show_admin_button'  // что делает
        ],
        // sosal - показывает диалог
        'sosal' => [
            'word' => 'sosal',               // <--- МЕНЯЙ ЗДЕСЬ
            'hash' => hash('sha256', 'sosal'),
            'action' => 'show_dialog'
        ],
        // Можешь добавить ещё сколько угодно!
        'hammer' => [
            'word' => 'hammer',
            'hash' => hash('sha256', 'hammer'),
            'action' => 'show_dialog'
        ],
        'warhammer' => [
            'word' => 'warhammer',
            'hash' => hash('sha256', 'warhammer'),
            'action' => 'show_admin_button'
        ]
    ],
    
    // ===== НАСТРОЙКИ САЙТА =====
    'settings' => [
        'site_name' => 'Пещера Скалатракса',
        'admin_button_text' => 'Администратум',
        'version' => '4.0'
    ]
];

// Отправляем JSON
echo json_encode($config, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
?>