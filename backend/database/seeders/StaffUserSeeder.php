<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class StaffUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'staff@jcbrental.com'],
            [
                'name' => 'JCB Staff',
                'password' => 'Staff@12345',
                'role' => 'staff',
            ]
        );
    }
}