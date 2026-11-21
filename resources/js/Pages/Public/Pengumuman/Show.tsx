import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Bell, Calendar, ChevronRight, Info, AlertTriangle, AlertCircle, ArrowLeft } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { formatDate } from '@/lib/utils';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface PengumumanDetail {
    id: number;
    slug: string;
    tipe: 'info' | 'penting' | 'urgent';
    judul: string;
    konten: string;
    tanggal_mulai: string | null;
    tanggal_selesai: string | null;
    created_at: string;
}

interface ShowProps {
    pengumuman: PengumumanDetail;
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
            <pattern id="geo-pattern-pengumuman-detail" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-pengumuman-detail)" />
    </svg>
);

export default function PengumumanShow({ pengumuman, jsonLd, isPreview = false }: ShowProps) {
    const { t, i18n } = useTranslation();
    const currentLocale = (i18n.language || 'id') as 'id' | 'en';

    const getTipeBadge = (tipe: string) => {
        switch (tipe) {
            case 'urgent':
                return {
                    label: 'Mendesak / Urgent',
                    icon: AlertCircle,
                    classes: 'bg-rose-50 text-rose-700 border-rose-200/80',
                };
            case 'penting':
                return {
                    label: 'Penting',
                    icon: AlertTriangle,
                    classes: 'bg-amber-50 text-amber-700 border-amber-200/80',
                };
            default:
                return {
                    label: 'Informasi',
                    icon: Info,
                    classes: 'bg-blue-50 text-blue-700 border-blue-200/80',
                };
        }
    };

    const badge = getTipeBadge(pengumuman.tipe);
    const BadgeIcon = badge.icon;

    return (
        <PublicLayout jsonLd={jsonLd}>
            <Head>
                <title>{`${pengumuman.judul} — SMK Muhammadiyah Bligo`}</title>
            </Head>

            {isPreview && (
                <div className="bg-amber-500 text-white font-medium py-2 px-4 text-center text-xs sticky top-0 z-50 flex items-center justify-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                    <span>Pratinjau Mode Editor</span>
                </div>
            )}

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
                            <Link href="/pengumuman" className="hover:text-white transition-colors">
                                Pengumuman
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium truncate max-w-[200px]">
                                {pengumuman.judul}
                            </span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="mb-4">
                            <span className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold border ${badge.classes} bg-white shadow-xs`}>
                                <BadgeIcon className="w-3.5 h-3.5" />
                                {badge.label}
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.2] mb-6 tracking-tight max-w-3xl"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {pengumuman.judul}
                        </motion.h1>

                        <motion.div variants={fadeInUp} className="flex items-center gap-2 text-xs text-white/70">
                            <Calendar className="w-3.5 h-3.5 text-gold-400" />
                            <span>Diterbitkan: {formatDate(pengumuman.created_at, currentLocale)}</span>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Maklumat Body */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-4xl mx-auto px-6 sm:px-8">
                    <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-12 shadow-sm mb-8">
                        <div
                            className="prose prose-sm sm:prose-base text-neutral-800 leading-relaxed font-sans font-normal"
                            dangerouslySetInnerHTML={{ __html: pengumuman.konten }}
                        />
                    </div>

                    <div className="text-center">
                        <Link
                            href="/pengumuman"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-semibold transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali ke Daftar Pengumuman</span>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
