<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('drivers', function (Blueprint $table) {
            $table->id();

            $table->string('full_name');
            $table->string('nic_number')->unique();
            $table->string('phone_number');
            $table->string('email')->nullable();
            $table->text('address')->nullable();

            $table->string('licence_number')->unique();
            $table->date('licence_expiry_date');
            $table->unsignedInteger('experience_years')->default(0);

            $table->string('profile_image')->nullable();
            $table->string('licence_image')->nullable();

            $table->enum('status', [
                'available',
                'assigned',
                'inactive'
            ])->default('available');
            
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('drivers');
    }
};
