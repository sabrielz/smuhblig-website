import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Newspaper, ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ArticleCard } from '@/Components/UI/ArticleCard';
import { staggerContainer, fadeInUp } from '@/lib/motion';

export interface ArticleItem {
    id: number;
    title: string;
    excerpt: string;
    slug: string;
    thumbnail: string;
    published_at: string;
    category: { name: string; color: string };
    author: { name: string; avatar: string };
}

export interface BeritaSectionProps {
    beritaTerbaru: ArticleItem[];
    kontenBerita?: Record<string, string>;
}

export function BeritaSection({ beritaTerbaru, kontenBerita }: BeritaSectionProps) {
    const { t } = useTranslation();

    return (
        <section
            id="beranda-berita"
            className="py-24 lg:py-32 bg-neutral-50/60 relative overflow-hidden"
            aria-label="Berita terkini"
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
                >
                    <div className="max-w-2xl">
                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-200/70 text-primary-700 font-sans text-xs font-semibold tracking-wider uppercase mb-3">
                            <Newspaper className="w-3.5 h-3.5 text-primary-600" />
                            <span>{kontenBerita?.label || 'Kabar & Informasi Terkini'}</span>
                        </motion.div>
                        <motion.h2
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {kontenBerita?.headline || 'Warta SMK Muhammadiyah Bligo'}
                        </motion.h2>
                        {kontenBerita?.subheadline && (
                            <motion.p
                                variants={fadeInUp}
                                className="mt-3 text-base text-neutral-600 leading-relaxed font-normal"
                            >
                                {kontenBerita.subheadline}
                            </motion.p>
                        )}
                    </div>

                    <motion.div variants={fadeInUp} className="shrink-0">
                        <Link
                            href="/berita"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200/90 hover:border-primary-500 bg-white hover:bg-primary-50 text-neutral-800 hover:text-primary-700 text-xs sm:text-sm font-semibold transition-all duration-200 shadow-xs"
                        >
                            <span>Indeks Berita Lengkap</span>
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </motion.div>

                {beritaTerbaru.length > 0 ? (
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {beritaTerbaru.map((article) => (
                            <motion.div key={article.id} variants={fadeInUp}>
                                <ArticleCard article={article} className="h-full" />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <div className="bg-white rounded-2xl border border-neutral-200/80 p-12 text-center text-neutral-400">
                        <Newspaper className="w-12 h-12 text-neutral-300 mx-auto mb-3" />
                        <p className="text-sm font-medium">Belum ada publikasi artikel berita terbaru.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
export default BeritaSection;
