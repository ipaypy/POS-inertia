<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PosController extends Controller
{
    public function index()
    {
        $products = Product::latest()->get();
        return Inertia::render('POS/Index', [
            'products' => $products
        ]);
    }
    public function menu()
    {
        $products = Product::latest()->paginate(8);
        return Inertia::render('POS/ListsProduct', [
            'products' => $products
        ]);
    }
}
