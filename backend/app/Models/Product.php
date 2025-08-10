<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    //
        protected $fillable = [
        'name',
        'price',
        'quantity',
        'image',
        'category_id', // Use category_id if you want to link products to categories
    ];

    public function category(){
        return $this->belongsTo(Category::class);
    }
}
