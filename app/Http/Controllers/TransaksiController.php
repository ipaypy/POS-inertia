<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\Transaksi;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TransaksiController extends Controller
{

    public function index()
    {
        $histories = Transaksi::with('orders.product')->latest()->get();

        return Inertia::render('Transaction/Index', [
            'histories' => $histories,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer' => 'nullable|string|max:255',
            'paid' => 'required|integer|min:0',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.qty' => 'required|integer|min:1',
            'items.*.note' => 'nullable|string',
        ]);

        $transaksi = DB::transaction(function () use ($validated) {
            $productIds = collect($validated['items'])->pluck('product_id')->unique();
            $products = Product::whereIn('id', $productIds)->get()->keyBy('id');

            $orderRows = [];
            $totalPrice = 0;
            $taxRate = 0.11;

            foreach ($validated['items'] as $item) {
                $product = $products[$item['product_id']];

                if ($product->stock < $item['qty']) {
                    throw new \Exception("Stock tidak cukup untuk produk: " . $product->name);
                }

                $subtotal = $product->price * $item['qty'];
                $tax = $subtotal * $taxRate;
                $totalPrice += $subtotal + $tax;

                $orderRows[] = [
                    'product_id' => $product->id,
                    'qty' => $item['qty'],
                    'subtotal' => $subtotal
                ];

                $product->decrement('stock', $item['qty']);
            }

            $transaksi = Transaksi::create([
                'user_id' => auth()->id(),
                'customer' => $validated['customer'] ?? '-',
                'total_price' => $totalPrice,
                'paid' => $validated['paid'],
                'change' => $validated['paid'] - $totalPrice
            ]);

            foreach ($orderRows as $row) {
                Order::create([
                    'transaksi_id' => $transaksi->id,
                    'product_id' => $row['product_id'],
                    'qty' => $row['qty'],
                    'subtotal' => $row['subtotal'],
                ]);
            }

            return $transaksi;
        });
        return back()->with('success', 'Transaksi Berhasil Di Simpan');
    }
}
