<?php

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
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->string('name_category')->unique();
            $table->timestamps();
        });
            DB::table('categories')->insert([
            ['name_category' => 'Electronics'],
            ['name_category' => 'Fashion'],
            ['name_category' => 'Home & Garden'],
            ['name_category' => 'Sports'],
            ['name_category' => 'Health & Beauty'],
        ]);
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('categories');
    }
};
