import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { ChevronRight, ArrowLeft, Activity, Clock, User, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface EkskulDetail {
    id: number;
    slug: string;
    nama: string;
    deskripsi: string | null;
    jadwal: string | null;
    pembina?: {
        id: number;
        nama_lengkap: string;
        jabatan?: string | null;
        foto_url?: string | null;
    } | null;
    foto_url: string | null;
}

interface Props {
    ekskul: EkskulDetail;
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-ekskul-show" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-ekskul-show)" />
    </svg>
);

export default function EkstrakurikulerShow({ ekskul }: Props) {
    const { t } = useTranslation();

    return (
        <PublicLayout>
            <Head>
                <title>{`${ekskul.nama} — Ekstrakurikuler SMK Muhammadiyah Bligo`}</title>
                <meta name="description" content={ekskul.deskripsi || ekskul.nama} />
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
                            <Link href="/ekstrakurikuler" className="hover:text-white transition-colors">
                                Ekstrakurikuler
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium truncate max-w-[200px]">
                                {ekskul.nama}
                            </span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="mb-4">
                            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-gold-300 border border-white/15 backdrop-blur-md flex items-center gap-1.5 shadow-xs">
                                <Activity className="w-3.5 h-3.5 text-gold-400" />
                                Pengembangan Karakter & Minat Bakat
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.2] mb-6 tracking-tight max-w-3xl"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {ekskul.nama}
                        </motion.h1>
                    </motion.div>
                </div>
            </section>

            {/* Content Details */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-4xl mx-auto px-6 sm:px-8">
                    {/* Featured Photo */}
                    {ekskul.foto_url && (
                        <div className="rounded-3xl overflow-hidden mb-10 shadow-lg border border-neutral-200 -mt-24 relative z-20 bg-white">
                            <img
                                src={ekskul.foto_url}
                                alt={ekskul.nama}
                                className="w-full h-auto max-h-[500px] object-cover"
                            />
                        </div>
                    )}

                    {/* Schedule & Pembina Strip */}
                    <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 sm:p-8 shadow-xs mb-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                                <Clock className="w-6 h-6 stroke-[1.8]" />
                            </div>
                            <div>
                                <p className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">Jadwal Latihan / Kumpul</p>
                                <p className="text-sm sm:text-base font-bold text-neutral-900 mt-0.5">
                                    {ekskul.jadwal || 'Setiap Sabtu Sore'}
                                </p>
                            </div>
                        </div>

                        {ekskul.pembina && (
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-gold-50 text-gold-600 flex items-center justify-center shrink-0">
                                    <User className="w-6 h-6 stroke-[1.8]" />
                                </div>
                                <div>
                                    <p className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">Guru Pembina</p>
                                    <p className="text-sm sm:text-base font-bold text-neutral-900 mt-0.5">
                                        {ekskul.pembina.nama_lengkap}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-12 shadow-sm mb-8">
                        <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-4">Profil & Kegiatan</h2>
                        <div
                            className="prose prose-sm sm:prose-base text-neutral-700 leading-relaxed font-normal"
                            dangerouslySetInnerHTML={{
                                __html: ekskul.deskripsi || '<p>Tidak ada rincian deskripsi tambahan untuk ekstrakurikuler ini.</p>',
                            }}
                        />
                    </div>

                    <div className="text-center">
                        <Link
                            href="/ekstrakurikuler"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-semibold transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali ke Daftar Ekstrakurikuler</span>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
