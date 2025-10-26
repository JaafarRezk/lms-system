<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class ApiKeyMiddleware
{
    public function handle(Request $request, Closure $next)
    {
        $apiKey = $request->header('api_key');

        $validKey = env('API_ACCESS_KEY', 'bcd7977e1c424a6d97acbff2997f3b64');

        if ($apiKey !== $validKey) {
            return response()->json(['error' => 'Unauthorized. Invalid API key.'], 401);
        }

        return $next($request);
    }
}
