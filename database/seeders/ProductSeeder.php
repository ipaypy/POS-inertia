<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $products = [
            [
                'name' => 'Nasi Goreng Spesial',
                'price' => 25000,
                'stock' => 50,
                'image' => 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Nasi+Goreng',
                'category' => 'Makanan',
            ],
            [
                'name' => 'Mie Ayam Bakso',
                'price' => 18000,
                'stock' => 40,
                'image' => 'https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Mie+Ayam',
                'category' => 'Makanan',
            ],
            [
                'name' => 'Ayam Bakar Lalapan',
                'price' => 28000,
                'stock' => 30,
                'image' => 'https://via.placeholder.com/300x200/FFA07A/FFFFFF?text=Ayam+Bakar',
                'category' => 'Makanan',
            ],
            [
                'name' => 'Sate Ayam Madura',
                'price' => 22000,
                'stock' => 35,
                'image' => 'https://via.placeholder.com/300x200/DDA0DD/FFFFFF?text=Sate+Ayam',
                'category' => 'Makanan',
            ],
            [
                'name' => 'Gado-Gado Betawi',
                'price' => 15000,
                'stock' => 25,
                'image' => 'https://via.placeholder.com/300x200/98FB98/FFFFFF?text=Gado-Gado',
                'category' => 'Makanan',
            ],
            [
                'name' => 'Es Teh Manis',
                'price' => 5000,
                'stock' => 100,
                'image' => 'https://via.placeholder.com/300x200/87CEEB/FFFFFF?text=Es+Teh',
                'category' => 'Minuman',
            ],
            [
                'name' => 'Es Jeruk Peras',
                'price' => 7000,
                'stock' => 80,
                'image' => 'https://via.placeholder.com/300x200/FFD700/FFFFFF?text=Es+Jeruk',
                'category' => 'Minuman',
            ],
            [
                'name' => 'Kopi Susu Gula Aren',
                'price' => 12000,
                'stock' => 60,
                'image' => 'https://via.placeholder.com/300x200/8B4513/FFFFFF?text=Kopi+Susu',
                'category' => 'Minuman',
            ],
            [
                'name' => 'Jus Alpukat',
                'price' => 15000,
                'stock' => 45,
                'image' => 'https://via.placeholder.com/300x200/228B22/FFFFFF?text=Jus+Alpukat',
                'category' => 'Minuman',
            ],
            [
                'name' => 'Kerupuk Kaleng',
                'price' => 2000,
                'stock' => 150,
                'image' => 'https://via.placeholder.com/300x200/D2691E/FFFFFF?text=Kerupuk',
                'category' => 'Lainnya',
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
