import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import PublicLayout from '@/Layouts/PublicLayout';
import { ArticleCard } from '@/Components/UI/ArticleCard';
import { Calendar, ChevronRight, User, Tag, Share2, ArrowLeft, Clock } from 'lucide-react';
import { ShareButtons } from '@/Components/UI/ShareButtons';
import { ResponsiveImage } from '@/Components/UI/ResponsiveImage';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface ShowProps {
    article: {
        id: number;
        slug: string;
        title: string;
        excerpt: string;
        content: string;
        published_at: string;
        thumbnail: string;
        video_url?: string | null;
        video_poster?: string | null;
        category: {
            id: number;
            name: string;
            slug: string;
            color: string;
        };
        author: {
            name: string;
            avatar: string;
        };
        tags?: Array<{
            id: number;
            name: string;
            slug: string;
        }>;
    };
    relatedArticles: any[];
    categories: {
        id: number;
        name: string;
        slug: string;
        articles_count: number;
    }[];
    jsonLd?: Record<string, any>[];
    isPreview?: boolean;
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-article" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-article)" />
    </svg>
);

export default function BeritaShow({
    article,
    relatedArticles,
    categories,
    jsonLd,
    isPreview = false,
}: ShowProps) {
    const { t } = useTranslation();

    return (
        <PublicLayout jsonLd={jsonLd}>
            <Head>
                <title>{`${article.title} — SMK Muhammadiyah Bligo`}</title>
                <meta name="description" content={article.excerpt} />
            </Head>

            {/* Hero Header */}
            <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white overflow-hidden py-20 lg:py-28">
                <GeometricPattern />

                <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                    >
                        {/* Breadcrumbs */}
                        <motion.nav
                            variants={fadeInUp}
                            className="flex items-center gap-2 text-white/60 text-xs sm:text-sm mb-6"
                            aria-label="Breadcrumb"
                        >
                            <Link href="/" className="hover:text-white transition-colors">
                                {t('nav.home') || 'Beranda'}
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <Link href="/berita" className="hover:text-white transition-colors">
                                Berita
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium truncate max-w-[200px]">
                                {article.category?.name || 'Artikel'}
                            </span>
                        </motion.nav>

                        {/* Category & Date */}
                        <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 mb-4">
                            <span
                                className="px-3.5 py-1 rounded-full text-xs font-bold shadow-xs backdrop-blur-md"
                                style={{
                                    backgroundColor: article.category?.color ? `${article.category.color}E6` : '#003f87E6',
                                    color: '#ffffff',
                                }}
                            >
                                {article.category?.name || 'Berita'}
                            </span>

                            <div className="flex items-center gap-1.5 text-xs text-white/70">
                                <Calendar className="w-3.5 h-3.5 text-gold-400" />
                                <span>{article.published_at}</span>
                            </div>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.2] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {article.title}
                        </motion.h1>

                        {/* Author */}
                        <motion.div variants={fadeInUp} className="flex items-center gap-3 pt-2">
                            <img
                                src={article.author.avatar}
                                alt={article.author.name}
                                className="w-10 h-10 rounded-full object-cover border-2 border-white/20"
                            />
                            <div>
                                <p className="text-xs text-white/60">Ditulis oleh</p>
                                <p className="text-sm font-bold text-white">{article.author.name}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Main Content Layout */}
            <section className="py-16 lg:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                        
                        {/* Article Content Body (8 cols) */}
                        <div className="lg:col-span-8">
                            {/* Featured Image */}
                            {article.thumbnail && (
                                <div className="rounded-3xl overflow-hidden mb-10 shadow-lg border border-neutral-200">
                                    <img
                                        src={article.thumbnail}
                                        alt={article.title}
                                        className="w-full h-auto max-h-[600px] object-contain bg-neutral-100"
                                    />
                                </div>
                            )}

                            {/* Article Video */}
                            {article.video_url && (
                                <div className="rounded-3xl overflow-hidden mb-10 shadow-lg border border-neutral-200 bg-black">
                                    <video
                                        src={article.video_url}
                                        poster={article.video_poster ?? undefined}
                                        controls
                                        preload="metadata"
                                        className="w-full h-auto max-h-[600px]"
                                    />
                                </div>
                            )}

                            {/* Prose HTML Content */}
                            <div
                                className="prose prose-lg max-w-none text-neutral-800 leading-relaxed font-sans"
                                dangerouslySetInnerHTML={{ __html: article.content }}
                            />

                            {/* Tags list */}
                            {article.tags && article.tags.length > 0 && (
                                <div className="mt-12 pt-6 border-t border-neutral-100 flex flex-wrap items-center gap-2">
                                    <Tag className="w-4 h-4 text-neutral-400 mr-1" />
                                    {article.tags.map((tag) => (
                                        <span
                                            key={tag.id}
                                            className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-600 hover:bg-neutral-200 transition-colors"
                                        >
                                            #{tag.name}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Share buttons */}
                            <div className="mt-8 pt-6 border-t border-neutral-100">
                                <ShareButtons
                                    title={article.title}
                                    url={typeof window !== 'undefined' ? window.location.href : ''}
                                />
                            </div>
                        </div>

                        {/* Sidebar (4 cols) */}
                        <div className="lg:col-span-4 space-y-8">
                            {/* Categories Widget */}
                            <div className="bg-neutral-50 rounded-3xl border border-neutral-200/90 p-6 sm:p-7 shadow-xs">
                                <h3 className="font-bold text-base text-neutral-900 mb-4 pb-3 border-b border-neutral-200">
                                    Kategori Berita
                                </h3>
                                <div className="space-y-2">
                                    {categories.map((c) => (
                                        <Link
                                            key={c.id}
                                            href={`/berita?category=${c.id}`}
                                            className="flex items-center justify-between p-2.5 rounded-xl hover:bg-white text-xs font-semibold text-neutral-700 hover:text-primary-600 transition-all"
                                        >
                                            <span>{c.name}</span>
                                            <span className="px-2 py-0.5 rounded-full bg-neutral-200/70 text-neutral-600 text-[11px]">
                                                {c.articles_count}
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Back to news button */}
                            <Link
                                href="/berita"
                                className="w-full py-3.5 px-4 rounded-xl bg-primary-50 hover:bg-primary-100 text-primary-700 font-semibold text-xs flex items-center justify-center gap-2 transition-colors"
                            >
                                <ArrowLeft className="w-4 h-4" />
                                <span>Kembali ke Indeks Berita</span>
                            </Link>
                        </div>
                    </div>

                    {/* Related Articles Strip */}
                    {relatedArticles && relatedArticles.length > 0 && (
                        <div className="mt-20 pt-16 border-t border-neutral-200">
                            <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 mb-8" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                                Berita Terkait Lainnya
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {relatedArticles.map((rel) => (
                                    <ArticleCard key={rel.id} article={rel} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
