<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;

#[Fillable([
    'user_id',
    'customer',
    'total_price',
    'paid',
    'change',
])]
class Transaksi extends Model
{
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function getOrderItems()
    {
        return $this->orders()->with('product')->get();
    }
}
