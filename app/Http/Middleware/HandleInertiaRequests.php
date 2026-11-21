<?php

namespace App\Http\Middleware;

use App\Models\Agenda;
use App\Models\Galeri;
use App\Models\NotifikasiAdmin;
use App\Models\Pengaturan;
use App\Models\Pengumuman;
use App\Models\PesanKontak;
use App\Support\ArticleWorkflow;
use Artesaos\SEOTools\Facades\SEOTools;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            'csp_nonce' => fn () => $request->attributes->get('csp_nonce', ''),

            'locale' => fn () => app()->getLocale(),
            'availableLocales' => fn () => config('app.available_locales', ['id', 'en']),

            'auth' => fn () => [
                'user' => $request->user() ? [
                    'id' => $request->user()->id,
                    'name' => $request->user()->name,
                    'email' => $request->user()->email,
                    'avatar' => $request->user()->avatar ?? null,
                    'avatar_url' => $request->user()->avatar_url,
                    'role' => $request->user()->roles?->first()?->name ?? null,
                    'roles' => $request->user()->roles?->pluck('name')->toArray() ?? [],
                    'permissions' => $request->user()->getAllPermissions()->pluck('name')->toArray(),
                    'is_admin' => $request->user()->isAdmin(),
                    'is_editor' => $request->user()->isEditor(),
                    'is_author' => $request->user()->isAuthor(),
                    'can' => [
                        'kelola_galeri' => Gate::forUser($request->user())->allows('viewAny', Galeri::class),
                        'kelola_pengumuman' => Gate::forUser($request->user())->allows('viewAny', Pengumuman::class),
                        'kelola_agenda' => Gate::forUser($request->user())->allows('viewAny', Agenda::class),
                        'publish_artikel' => $request->user()->isAdmin() || $request->user()->isEditor() || ! Pengaturan::bool('artikel_approval'),
                        'hapus_artikel' => $request->user()->isAdmin() || $request->user()->isEditor(),
                    ],
                    'artikel_status_options' => ArticleWorkflow::allowedStatuses($request->user()),
                ] : null,
            ],

            'notifikasi_count' => fn () => $request->user()
                ? NotifikasiAdmin::untukUser($request->user()->id)->belumDibaca()->count()
                : 0,

            'pesan_baru_count' => fn () => $request->user()
                ? PesanKontak::baru()->count()
                : 0,

            'pengaturan' => fn () => Cache::remember('pengaturan.shared', 3600, function () {
                $tableName = (new Pengaturan)->getTable();
                if (! Schema::hasTable($tableName)) {
                    return $this->defaultPengaturan();
                }

                try {
                    $settings = Pengaturan::getAllSettings();
                    $merged = array_merge($this->defaultPengaturan(), $settings);

                    $booleanKeys = [
                        'artikel_approval',
                        'artikel_ai_enabled',
                        'multibahasa_enabled',
                        'ai_translate_auto',
                        'email_notif_artikel_pending',
                        'email_notif_pesan_baru',
                    ];

                    foreach ($booleanKeys as $bKey) {
                        if (array_key_exists($bKey, $merged)) {
                            $merged[$bKey] = filter_var($merged[$bKey], FILTER_VALIDATE_BOOLEAN);
                        }
                    }

                    return $merged;
                } catch (\Exception $e) {
                    return $this->defaultPengaturan();
                }
            }),

            'flash' => fn () => [
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
                'warning' => $request->session()->get('warning'),
                'info' => $request->session()->get('info'),
            ],

            'seo' => fn () => $this->generateSeo(),
        ]);
    }

    /**
     * Render tag SEO dengan fallback global: og:locale, gambar OG/Twitter default.
     */
    private function generateSeo(): string
    {
        $og = SEOTools::opengraph();
        $og->addProperty('locale', app()->getLocale() === 'en' ? 'en_US' : 'id_ID');

        $html = SEOTools::generate();
        if (! str_contains($html, 'og:image')) {
            $image = url('/images/og-default.jpg');
            $alt = (string) config('app.name');
            $og->addImage($image, ['secure_url' => $image, 'type' => 'image/jpeg', 'width' => 1200, 'height' => 630, 'alt' => $alt]);
            SEOTools::twitter()->setImage($image);
            SEOTools::twitter()->addValue('image:alt', $alt);
            $html = SEOTools::generate();
        }

        return $html;
    }

    /**
     * Default pengaturan values when database is not yet seeded.
     *
     * @return array<string, string|bool|null>
     */
    private function defaultPengaturan(): array
    {
        return [
            'site_name' => 'SMK Muhammadiyah Bligo',
            'site_tagline' => 'Mencetak Generasi Unggul dan Berakhlak',
            'site_email' => 'info@smkmuhbligo.sch.id',
            'site_phone' => '',
            'site_address' => '',
            'site_logo' => null,
            'artikel_approval' => 'false',
            'artikel_ai_enabled' => 'true',
            'multibahasa_enabled' => 'true',
            'sosial_instagram' => '',
            'sosial_youtube' => '',
            'sosial_facebook' => '',
            'sosial_tiktok' => '',
            'seo_meta_description' => '',
            'seo_google_analytics' => '',
            'ai_provider' => 'anthropic',
            'ai_translate_auto' => 'false',
        ];
    }
}
