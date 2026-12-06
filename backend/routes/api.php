<?php

use App\Http\Controllers\Api\ContactController;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'spacestack-api',
    ]);
});

Route::post('/contact', [ContactController::class, 'store']);
