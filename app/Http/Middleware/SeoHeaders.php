<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Header SEO terpusat: X-Robots-Tag, Link canonical, normalisasi trailing slash, Vary.
 */
class SeoHeaders
{
    /** @var list<string> */
    private const PRIVATE_PREFIXES = [
        'admin', 'login', 'logout', 'lupa-password', 'reset-password',
        'two-factor-challenge', 'dashboard', 'api', 'pencarian',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        $pathInfo = $request->getPathInfo();

        if ($request->isMethod('GET') && $pathInfo !== '/' && str_ends_with($pathInfo, '/')) {
            $query = $request->getQueryString();

            return new RedirectResponse(rtrim($request->url(), '/').($query ? '?'.$query : ''), 301);
        }

        $response = $next($request);

        if ($this->isPrivate($request->path()) || ! app()->environment('production')) {
            $response->headers->set('X-Robots-Tag', 'noindex, nofollow');

            return $response;
        }

        if ($request->isMethod('GET') && $response->getStatusCode() === 200 && ! $request->header('X-Inertia')) {
            // url() tanpa query string = canonical bersih dari utm_*, fbclid, gclid.
            $response->headers->set('Link', '<'.$request->url().'>; rel="canonical"', false);
            $response->headers->set('Vary', 'Accept-Encoding', false);
        }

        return $response;
    }

    private function isPrivate(string $path): bool
    {
        return in_array(explode('/', trim($path, '/'))[0], self::PRIVATE_PREFIXES, true);
    }
}
