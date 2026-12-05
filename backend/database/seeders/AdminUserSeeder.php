<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@jcbrental.com'],
            [
                'name' => 'JCB Administrator',
                'password' => 'Admin@12345',
                'role' => 'admin',
            ]
        );
    }
}
