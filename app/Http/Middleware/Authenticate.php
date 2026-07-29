<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class Authenticate
{
    /**
     * Handle an incoming request.
     *
     * @param  Closure(Request): (Response)  $next
     */
    protected function redirectTo(Request $request): ?string
    {
        if (! $request->expectsJson()) {
            // Flash pesan ke session SEBELUM redirect terjadi.
            // Ini yang bakal ditangkep sebagai flash props di halaman login nanti.
            $request->session()->flash('auth_message', 'Anda harus login terlebih dahulu.');

            return route('login');
        }
        return null;
    }

    public function handle(Request $request, Closure $next): Response
    {
        return $next($request);
    }
}
