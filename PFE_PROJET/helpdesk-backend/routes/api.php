<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\AdminController;

// ─── AUTH (Public) ─────────────────────────────
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login',    [AuthController::class, 'login']);

// ─── Routes Protégées ──────────────────────────
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me',      [AuthController::class, 'me']);

    // Tickets
    Route::apiResource('tickets', TicketController::class);

    // Comments
    Route::post('tickets/{ticket}/comments', [CommentController::class, 'store']);
    Route::delete('comments/{comment}',      [CommentController::class, 'destroy']);

    // Categories
    Route::get('categories', [CategoryController::class, 'index']);

    // ─── Admin Only ────────────────────────────
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/stats',           [AdminController::class, 'stats']);
        Route::get('/users',           [AdminController::class, 'users']);
        Route::put('/users/{id}/role', [AdminController::class, 'updateUserRole']);
        Route::post('/categories',     [CategoryController::class, 'store']);
    });
});