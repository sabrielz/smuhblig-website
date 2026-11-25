import { visitPage } from '@/lib/utils';
import React, { useState } from 'react';
import { Head, router, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import PublicLayout from '@/Layouts/PublicLayout';
import { ArticleCard } from '@/Components/UI/ArticleCard';
import { EmptyState } from '@/Components/UI/EmptyState';
import { Pagination } from '@/Components/UI/Pagination';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { Search, Newspaper, ChevronRight, X, Tag, Sparkles } from 'lucide-react';

interface Category {
    id: number;
    name: string;
    slug: string;
}

interface IndexProps {
    articles: {
        data: any[];
        current_page: number;
        last_page: number;
        total: number;
        links?: any[];
    };
    categories: Category[];
    filters: {
        category?: string;
        tag?: string;
        q?: string;
    };
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-berita" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-berita)" />
    </svg>
);

export default function BeritaIndex({ articles, categories, filters }: IndexProps) {
    const { t } = useTranslation();
    const [searchQuery, setSearchQuery] = useState(filters?.q || '');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            route('berita.index'),
            { ...filters, q: searchQuery, page: 1 },
            { preserveState: true }
        );
    };

    const handleCategoryClick = (categoryId?: number) => {
        const queryParams = { ...filters, page: 1 } as any;
        if (categoryId) {
            queryParams.category = categoryId;
        } else {
            delete queryParams.category;
        }

        router.get(route('berita.index'), queryParams, { preserveState: true });
    };

    return (
        <PublicLayout>
            <Head>
                <title>Berita & Warta Sekolah — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Informasi terkini, agenda kegiatan, serta liputan prestasi SMK Muhammadiyah Bligo." />
            </Head>

            {/* Hero Header */}
            <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white overflow-hidden min-h-[44vh] flex items-center py-24 lg:py-28">
                <GeometricPattern />

                <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 w-full">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="max-w-3xl"
                    >
                        {/* Breadcrumb */}
                        <motion.nav
                            variants={fadeInUp}
                            className="flex items-center gap-2 text-white/60 text-xs sm:text-sm mb-6"
                            aria-label="Breadcrumb"
                        >
                            <Link href="/" className="hover:text-white transition-colors">
                                {t('nav.home') || 'Beranda'}
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium">Berita & Artikel</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Newspaper className="w-3.5 h-3.5" />
                            <span>Pusat Publikasi & Kabar Terkini</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Warta & Dinamika Pendidikan
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Kumpulan rilis resmi, liputan kegiatan akademik, ekstrakurikuler, dan perkembangan inovasi dari kampus SMK Muhammadiyah Bligo.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter & Search Bar Floating */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        {/* Categories pills */}
                        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 custom-scrollbar">
                            <button
                                onClick={() => handleCategoryClick(undefined)}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                    !filters?.category
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                Semua Kategori
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => handleCategoryClick(cat.id)}
                                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                        filters?.category === String(cat.id)
                                            ? 'bg-primary-600 text-white shadow-xs'
                                            : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                    }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>

                        {/* Search input form */}
                        <form onSubmit={handleSearch} className="w-full md:w-72 relative">
                            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Cari artikel berita..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                            />
                        </form>
                    </div>
                </div>
            </section>

            {/* Articles Grid Section */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {articles.data && articles.data.length > 0 ? (
                        <div className="space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {articles.data.map((article: any) => (
                                    <ArticleCard key={article.id} article={article} className="h-full" />
                                ))}
                            </div>

                            {/* Pagination component */}
                            {articles.last_page > 1 && (
                                <div className="pt-8 flex justify-center">
                                    <Pagination currentPage={articles.current_page} totalPages={articles.last_page} onPageChange={visitPage} />
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <Newspaper className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Tidak Ada Artikel Ditemukan</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Coba sesuaikan kata kunci pencarian atau pilih kategori yang berbeda.
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    router.get(route('berita.index'));
                                }}
                                className="mt-5 px-5 py-2.5 rounded-xl bg-primary-600 text-white text-xs font-semibold hover:bg-primary-700 transition-colors shadow-xs"
                            >
                                Reset Filter
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
