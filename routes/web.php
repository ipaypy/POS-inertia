<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PosController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TransaksiController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// === RUTE PUBLIK ===
Route::get('/', [PosController::class, 'index'])->name('pos.index');

Route::middleware(['guest'])->group(function () {
    Route::get('/login', [AuthController::class, 'LoginPage'])->name('login');
    Route::post('/login', [AuthController::class, 'login'])->name('login.attempt');
    Route::post('/register', [AuthController::class, 'register'])->name('register');
});


// === RUTE YANG BUTUH LOGIN ===
Route::middleware('auth')->group(function () {
    // Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Transaksi
    Route::post('/transaksi', [TransaksiController::class, 'store'])->name('transaksi.store');
    Route::get('/history', [TransaksiController::class, 'index'])->name('transaksi.index');

    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    // Resources

    // Menu
    Route::get('/menu', [PosController::class, 'menu'])->name('pos.menu');
    Route::resource('users', UserController::class);
});

Route::resource('products', ProductController::class);
