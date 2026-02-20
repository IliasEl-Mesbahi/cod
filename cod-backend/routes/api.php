// routes/api.php
<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CommentController;
use App\Http\Controllers\Api\MapController;
use App\Http\Controllers\Api\ProblemController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    // Authentication Routes
    Route::post('register', [AuthController::class, 'register']);
    Route::post('login', [AuthController::class, 'login']);
    
    // Public Routes
    Route::get('problems', [ProblemController::class, 'index']);
    Route::get('problems/{phone}', [ProblemController::class, 'show']);
    Route::get('stats', [ProblemController::class, 'getStats']);
    Route::get('map', [MapController::class, 'getMapData']);
    
    // Protected Routes
    Route::middleware('auth:sanctum')->group(function () {
        // Auth
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('me', [AuthController::class, 'me']);
        
        // Problems
        Route::post('problems', [ProblemController::class, 'store']);
        Route::post('problems/{phone}/rate', [ProblemController::class, 'updateRating']);
        
        // Comments
        Route::post('comments', [CommentController::class, 'store']);
        Route::get('comments/{phone}', [CommentController::class, 'getByPhone']);
    });
});