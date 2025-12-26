<?php
# v.0.7.18
# f.v.7.18.1
if (!defined('IN_SITE')) die('tis_ni_ton');

if (!empty($_COOKIE['dev'])) {
    ini_set("display_errors", 1);
    error_reporting(E_ALL);
    define('DEVEL_MODE', true); // enable debug mode; true || false
    define('DBG_WRITE_LOG', DBG_INFO);
} else {
    ini_set("display_errors", 1);
    error_reporting(E_ALL);
    define('DEVEL_MODE', true); // enable debug mode; true || false

    if(!empty($_COOKIE['dbglog'])) {
        define('DBG_WRITE_LOG', true);
    } else {
        define('DBG_WRITE_LOG', DBG_WARNING);
    }
}


//define('DEVEL_MODE', true); // enable debug mode; true || false
define('MULTY_LANG', false); // enable multylang site; true || false
define('LANG_DETECT', 'path'); // set detect lang type; 'path' || 'subdomain'
define('STATIC_URL_ENDING', ''); // static url ending, like '.html'
define('BASE_PROTOCOL', 'https'); // if filled, and diffrent current - redirect; 'http' || 'https' || ''
//define('DBG_WRITE_LOG', DBG_WARNING);
define('ADMIN_PATH', 'admin');

define('STORE_REMOTE_FTP', false);
define('STORE_FTP_SERVER', ''); //host
define('STORE_FTP_USER_NAME', ''); // ftp user name
define('STORE_FTP_USER_PASS', ''); // ftp user password
define('STORE_FTP_DOMAIN', ''); // remote domain, like http://domain
define('STORE_FTP_PATH_PUBLIC_HTML', ''); // public path from ftp root






define('AUTH_DATA_ERROR', 100);			// Ошибка аутентификации
define('AUTH_BLOCKED', 101);			// Аккаунт заблокирован
define('AUTH_TRY_NEW_PASSWORD', 102);	// Предупреждение о бане и предложение вернуть пароль
define('AUTH_TEMP_BAN', 103);			// Временный бан по IP

define('DB_HOST', 'localhost');
define('DB_NAME', 'angelhel_db');
define('DB_USER', 'angelhel_db');
define('DB_PASSWORD', 'vHNsVY+4');
define('TOP_DOMAIN', 'angel-help.org');

define('GMT', time()); // Минск (web)
define('DIFF', -7200);

define('SECURE_MODE', false);

set_time_limit(3600);
ini_set('memory_limit', '256M');

if(!defined('PATH_SEPARATOR')) {
	define('PATH_SEPARATOR', getenv('COMSPEC')? ';' : ':');
}
