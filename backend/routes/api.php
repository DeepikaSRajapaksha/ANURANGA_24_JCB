
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\API\DriverController;

// ==========================================
// WEBSITE AND MOBILE PUBLIC AUTHENTICATION
// ==========================================

// Existing website login - session authentication
Route::post('/login', [AuthController::class, 'login']);

// New mobile login - Sanctum token authentication
Route::post('/mobile/login', [AuthController::class, 'mobileLogin']);


// ==========================================
// AUTHENTICATED ROUTES
// ==========================================

Route::middleware('auth:sanctum')->group(function () {

    // Existing website authentication
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // Mobile admin authentication
    Route::middleware('admin')->group(function () {

        Route::get('/mobile/user', [AuthController::class, 'mobileUser']);

        Route::post('/mobile/logout', [AuthController::class, 'mobileLogout']);

        // Existing admin user management
        Route::apiResource('users', UserController::class);

        // New admin driver management
        Route::apiResource('drivers', DriverController::class);

    });

});
