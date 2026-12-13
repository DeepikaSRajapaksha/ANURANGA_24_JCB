<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Driver extends Model
{
    protected $fillable = [
        'full_name',
        'nic_number',
        'phone_number',
        'email',
        'address',
        'licence_number',
        'licence_expiry_date',
        'experience_years',
        'profile_image',
        'licence_image',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'licence_expiry_date' => 'date',
            'experience_years' => 'integer',
        ];
    }
}
