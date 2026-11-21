import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, HelpCircle, Search, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import Accordion from '@/Components/UI/Accordion';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface FaqItem {
    id: number;
    kategori: 'umum' | 'pendaftaran' | 'akademik' | 'fasilitas';
    urutan: number;
    pertanyaan: string;
    jawaban: string;
}

interface Props {
    faqs: FaqItem[];
    faqJsonLd: Record<string, any>;
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-faq" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-faq)" />
    </svg>
);

export default function FaqIndex({ faqs, faqJsonLd }: Props) {
    const { t } = useTranslation();

    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    const kategoriLabels: Record<string, string> = {
        umum: 'Informasi Umum',
        pendaftaran: 'Pendaftaran & SPMB',
        akademik: 'Kurikulum & Akademik',
        fasilitas: 'Fasilitas & Sarana',
    };

    const categories = ['umum', 'pendaftaran', 'akademik', 'fasilitas'] as const;

    const filteredFaqs = useMemo(() => {
        return faqs.filter((item) => {
            const matchCategory = selectedCategory === 'all' || item.kategori === selectedCategory;
            const matchSearch =
                !search.trim() ||
                item.pertanyaan.toLowerCase().includes(search.toLowerCase()) ||
                item.jawaban.toLowerCase().includes(search.toLowerCase());

            return matchCategory && matchSearch;
        });
    }, [faqs, selectedCategory, search]);

    const groupedFaqs = useMemo(() => {
        const groups: Record<string, FaqItem[]> = {};

        categories.forEach((cat) => {
            const items = filteredFaqs.filter((f) => f.kategori === cat);
            if (items.length > 0) {
                groups[cat] = items;
            }
        });

        return groups;
    }, [filteredFaqs]);

    return (
        <PublicLayout jsonLd={[faqJsonLd]}>
            <Head>
                <title>Tanya Jawab & Bantuan (FAQ) — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Jawaban atas pertanyaan yang sering diajukan mengenai SPMB, jurusan, biaya, kurikulum, dan fasilitas sekolah." />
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
                            <span className="text-gold-300 font-medium">FAQ & Bantuan</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <HelpCircle className="w-3.5 h-3.5" />
                            <span>Pusat Jawaban & Panduan</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Pertanyaan yang Sering Diajukan
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Temukan penjelasan komprehensif mengenai prosedur pendaftaran siswa baru, konsentrasi jurusan, fasilitas bengkel, dan kegiatan kesiswaan.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Pills & Search */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 custom-scrollbar">
                            <button
                                onClick={() => setSelectedCategory('all')}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                    selectedCategory === 'all'
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                Semua Topik
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                        selectedCategory === cat
                                            ? 'bg-primary-600 text-white shadow-xs'
                                            : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                    }`}
                                >
                                    {kategoriLabels[cat]}
                                </button>
                            ))}
                        </div>

                        <div className="w-full md:w-72 relative">
                            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Cari pertanyaan..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:border-primary-500 transition-all"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Accordion FAQ Body */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-4xl mx-auto px-6 sm:px-8">
                    {Object.keys(groupedFaqs).length > 0 ? (
                        <div className="space-y-12">
                            {Object.entries(groupedFaqs).map(([cat, items]) => (
                                <div key={cat} className="space-y-4">
                                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-primary-600" />
                                        {kategoriLabels[cat]}
                                    </h2>

                                    <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 sm:p-8 shadow-xs">
                                        <Accordion
                                            items={items.map((f) => ({
                                                id: f.id.toString(),
                                                title: f.pertanyaan,
                                                content: (
                                                    <div
                                                        className="prose prose-sm text-neutral-600 leading-relaxed font-normal pt-2"
                                                        dangerouslySetInnerHTML={{ __html: f.jawaban }}
                                                    />
                                                ),
                                            }))}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <HelpCircle className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Pertanyaan Tidak Ditemukan</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Coba cari dengan kata kunci lain atau hubungi panitia melalui laman kontak.
                            </p>
                        </div>
                    )}

                    {/* Bottom CTA to Kontak */}
                    <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-primary-900 to-primary-700 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
                        <div>
                            <h3 className="font-serif text-xl sm:text-2xl font-bold">Masih Punya Pertanyaan Lain?</h3>
                            <p className="text-white/80 text-xs sm:text-sm mt-1">Tim kami siap membantu menjawab kendala atau pertanyaan spesifik Anda.</p>
                        </div>
                        <Link
                            href="/kontak"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold text-xs sm:text-sm shadow-md transition-all shrink-0"
                        >
                            <span>Hubungi Kami</span>
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
