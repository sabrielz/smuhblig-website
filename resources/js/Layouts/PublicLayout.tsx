import { storageUrl } from '@/lib/utils';
import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import parse from 'html-react-parser';
import Navbar from '@/Components/Layout/Navbar';
import Footer from '@/Components/Layout/Footer';
import { GlobalToast } from '@/Components/UI/GlobalToast';
import { ReadingProgressBar } from '@/Components/UI/ReadingProgressBar';
import { SharedProps } from '@/types';

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
interface PublicLayoutProps {
    children: React.ReactNode;
    jsonLd?: Record<string, any>[];
}

// ---------------------------------------------------------------------------
// PublicLayout
// ---------------------------------------------------------------------------
export default function PublicLayout({ children, jsonLd: additionalJsonLd }: PublicLayoutProps) {
    const { seo, pengaturan, csp_nonce, locale } = usePage<SharedProps>().props;
    const { url: currentUrl } = usePage();
    const currentPath = currentUrl.split('?')[0];

    // Structured Data (JSON-LD) — @graph: Organization + WebSite + WebPage
    const baseUrl = route('beranda').replace(/\/$/, '');
    const siteName = pengaturan?.site_name || 'SMK Muhammadiyah Bligo';
    const siteDescription = pengaturan?.site_tagline || 'Mencetak Generasi Unggul dan Berakhlak';
    const sameAs = [
        pengaturan?.sosial_instagram,
        pengaturan?.sosial_youtube,
        pengaturan?.sosial_facebook,
        pengaturan?.sosial_tiktok,
    ].filter((u): u is string => typeof u === 'string' && /^https?:\/\//.test(u));
    const orgId = `${baseUrl}/#organization`;
    const jsonLd = {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': ['EducationalOrganization', 'HighSchool'],
                '@id': orgId,
                name: siteName,
                url: baseUrl,
                description: siteDescription,
                logo: pengaturan?.site_logo ? `${baseUrl}${storageUrl(pengaturan.site_logo)}` : { '@type': 'ImageObject', url: `${baseUrl}/icon-512.png`, width: 512, height: 512 },
                areaServed: { '@type': 'AdministrativeArea', name: 'Kabupaten Pekalongan, Jawa Tengah' },
                knowsAbout: [
                    'Akuntansi dan Keuangan Lembaga',
                    'Farmasi Klinis dan Komunitas',
                    'Teknik Komputer dan Jaringan',
                    'Teknik Kendaraan Ringan Otomotif',
                    'Teknik dan Bisnis Sepeda Motor',
                ],
                image: `${baseUrl}/images/og-default.jpg`,
                ...(pengaturan?.site_email ? { email: pengaturan.site_email } : {}),
                ...(pengaturan?.site_phone ? { telephone: pengaturan.site_phone } : {}),
                address: {
                    '@type': 'PostalAddress',
                    streetAddress: pengaturan?.site_address || 'Jl. Raya Bligo',
                    addressLocality: 'Pekalongan',
                    addressRegion: 'Jawa Tengah',
                    addressCountry: 'ID',
                },
                ...(sameAs.length ? { sameAs } : {}),
            },
            {
                '@type': 'WebSite',
                '@id': `${baseUrl}/#website`,
                url: baseUrl,
                name: siteName,
                inLanguage: ['id-ID', 'en-US'],
                publisher: { '@id': orgId },
                potentialAction: {
                    '@type': 'SearchAction',
                    target: `${baseUrl}/pencarian?q={search_term_string}`,
                    'query-input': 'required name=search_term_string',
                },
            },
            {
                '@type': 'WebPage',
                '@id': `${baseUrl}${currentPath}#webpage`,
                url: `${baseUrl}${currentPath}`,
                isPartOf: { '@id': `${baseUrl}/#website` },
                about: { '@id': orgId },
                primaryImageOfPage: { '@type': 'ImageObject', url: `${baseUrl}/images/og-default.jpg`, width: 1200, height: 630 },
                speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-speakable]'] },
                inLanguage: locale === 'en' ? 'en-US' : 'id-ID',
            },
        ],
    };

    return (
        <>
            {/* ── SEO Head tags ── */}
            <Head>
                {/* Parse SEO tags dynamically from Artesaos SEOTools, filtering out raw text nodes like newlines */}
                {seo ? (
                    (() => {
                        const parsed = parse(seo);
                        const elements = Array.isArray(parsed) ? parsed : [parsed];
                        return elements.filter(React.isValidElement);
                    })()
                ) : (
                    <title>{pengaturan?.site_name || 'SMK Muhammadiyah Bligo'}</title>
                )}
                <link rel="alternate" hrefLang="id" href={`${baseUrl}${currentPath}?lang=id`} />
                {(pengaturan?.multibahasa_enabled ?? true) && (
                    <link rel="alternate" hrefLang="en" href={`${baseUrl}${currentPath}?lang=en`} />
                )}
                <script type="application/ld+json" nonce={csp_nonce}>
                    {JSON.stringify(jsonLd)}
                </script>
                {additionalJsonLd && additionalJsonLd.map((schema, index) => (
                    <script key={`jsonld-${index}`} type="application/ld+json" nonce={csp_nonce}>
                        {JSON.stringify(schema)}
                    </script>
                ))}
            </Head>

            {/* ── Layout shell ── */}
            <div className="flex min-h-screen flex-col relative selection:bg-gold-500/20 selection:text-primary-950">
                <ReadingProgressBar />
                <a
                    href="#konten"
                    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
                >
                    Lewati ke konten
                </a>
                <GlobalToast />
                <Navbar />
                <main id="konten" className="flex-1">{children}</main>
                <Footer />
            </div>
        </>
    );
}
