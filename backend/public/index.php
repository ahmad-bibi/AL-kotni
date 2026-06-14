<?php

// error_reporting(E_ALL);
// ini_set('display_errors', 1);
// ini_set('display_startup_errors', 1);

// link react
// header("Access-Control-Allow-Origin: *");
// header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
// header("Access-Control-Allow-Headers: Content-Type, Authorization");

// //  OPTIONS (Preflight)
// if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
//     http_response_code(200);
//     exit(0);
// }

require_once __DIR__ . '/../vendor/autoload.php';

use Dotenv\Dotenv;
use App\Core\Router;
use App\Core\Request;

$dotenv = Dotenv::createImmutable(__DIR__ . '/..');
$dotenv->load();

session_start();


set_exception_handler([
    \App\Core\ExceptionHandler::class,
    'handle'
]);

$request = new Request();
$router = new Router();


require_once __DIR__ . '/../routes/api.php';

try {
    $router->dispatch($request);
} catch (\Throwable $e) {
    echo '<pre>';
    echo $e->getMessage();
    echo "\n\n";
    echo $e->getFile();
    echo "\n";
    echo $e->getLine();
    echo '</pre>';
    die();
}