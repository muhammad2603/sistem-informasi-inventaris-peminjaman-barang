<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
$routes->group('api', function ($routes) {
    $routes->post('login', 'Api\AuthController::loginAttempt');
    $routes->get('me', 'Api\AuthController::currentlyAuthenticated');
});
