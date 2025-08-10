<?php

use App\Models\Category;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name')->unique();
            $table->decimal('price');
            $table->unsignedBigInteger('quantity');
            $table->string('image');
            $table->foreignIdFor(Category::class)->nullable()->constrained()->onDelete('cascade');
            $table->softDeletes();
            $table->timestamps();
        });

        DB::table('products')->insert([
            [
                'name' => 'Smartphone',
                'price' => 599.99,
                'quantity' => 10,
                'image' => 'smartphone.jpg',
                'category_id' => null, // Catégorie liée à ce produit
            ],
            [
                'name' => 'T-shirt',
                'price' => 19.99,
                'quantity' => 50,
                'image' => 'tshirt.jpg',
                'category_id' => null, // Catégorie liée à ce produit
            ],
            [
                'name' => 'Table de jardin',
                'price' => 129.99,
                'quantity' => 15,
                'image' => 'table-jardin.jpg',
                'category_id' => null, // Pas de catégorie, donc null
            ],
        ]);
    
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
