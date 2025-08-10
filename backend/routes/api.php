<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

Route::controller(ProductController::class)->group(function(){
    Route::get('/products','index');
    Route::post('/products','store');
    Route::put('/products/{product}','update');
    Route::get('/products/{product}','show');
    Route::delete('/products/{product}','destroy');
});
Route::controller(CategoryController::class)->group(function(){
    Route::get('/categories','index');
});