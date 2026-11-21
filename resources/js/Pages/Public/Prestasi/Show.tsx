import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ArrowLeft, Trophy, Calendar, BookOpen, Award, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface PrestasiDetail {
    id: number;
    slug: string;
    tingkat: 'sekolah' | 'kabupaten' | 'provinsi' | 'nasional' | 'internasional';
    tingkat_label: string;
    kategori: 'akademik' | 'non_akademik';
    kategori_label: string;
    tahun: number;
    tanggal: string | null;
    jurusan?: {
        id: number;
        nama: string;
        slug: string;
    } | null;
    judul: string;
    ringkasan: string | null;
    foto_url: string | null;
}

interface Props {
    prestasi: PrestasiDetail;
    jsonLd?: Record<string, any>[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-prestasi-show" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-prestasi-show)" />
    </svg>
);

export default function PrestasiShow({ prestasi, jsonLd }: Props) {
    const { t } = useTranslation();

    return (
        <PublicLayout jsonLd={jsonLd}>
            <Head>
                <title>{`${prestasi.judul} — SMK Muhammadiyah Bligo`}</title>
                <meta name="description" content={prestasi.ringkasan || prestasi.judul} />
            </Head>

            {/* Hero Header */}
            <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white overflow-hidden py-20 lg:py-28">
                <GeometricPattern />

                <div className="absolute -top-32 -right-32 w-96 h-96 bg-primary-600/30 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-gold-500/15 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10 text-center">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="flex flex-col items-center"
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
                            <Link href="/prestasi" className="hover:text-white transition-colors">
                                Prestasi
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium truncate max-w-[200px]">
                                {prestasi.judul}
                            </span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-gold-500 text-neutral-950 shadow-xs flex items-center gap-1.5">
                                <Award className="w-3.5 h-3.5" />
                                {prestasi.tingkat_label}
                            </span>
                            <span className="px-3.5 py-1 rounded-full text-xs font-semibold bg-white/15 text-white backdrop-blur-md">
                                {prestasi.kategori_label}
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.2] mb-6 tracking-tight max-w-3xl"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {prestasi.judul}
                        </motion.h1>

                        <motion.div variants={fadeInUp} className="flex items-center gap-2 text-xs text-white/70">
                            <Calendar className="w-3.5 h-3.5 text-gold-400" />
                            <span>Tahun Pencapaian: {prestasi.tahun}</span>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Content Details */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-4xl mx-auto px-6 sm:px-8">
                    {/* Featured Photo */}
                    {prestasi.foto_url && (
                        <div className="rounded-3xl overflow-hidden mb-10 shadow-lg border border-neutral-200 -mt-24 relative z-20 bg-white">
                            <img
                                src={prestasi.foto_url}
                                alt={prestasi.judul}
                                className="w-full h-auto max-h-[500px] object-cover"
                            />
                        </div>
                    )}

                    <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-12 shadow-sm mb-8">
                        <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-4">Ulasan Prestasi & Kejuaraan</h2>
                        <div
                            className="prose prose-sm sm:prose-base text-neutral-700 leading-relaxed font-normal"
                            dangerouslySetInnerHTML={{
                                __html: prestasi.ringkasan || '<p>Tidak ada ringkasan ulasan tambahan untuk prestasi ini.</p>',
                            }}
                        />

                        {prestasi.jurusan && (
                            <div className="mt-8 pt-6 border-t border-neutral-100 flex items-center gap-2 text-xs text-neutral-600">
                                <span>Konsentrasi Keahlian:</span>
                                <Link
                                    href={`/jurusan/${prestasi.jurusan.slug}`}
                                    className="font-bold text-primary-600 hover:text-primary-700"
                                >
                                    {prestasi.jurusan.nama}
                                </Link>
                            </div>
                        )}
                    </div>

                    <div className="text-center">
                        <Link
                            href="/prestasi"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-semibold transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali ke Galeri Prestasi</span>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
