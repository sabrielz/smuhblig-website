import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Bell, Calendar, ChevronRight, Info, AlertTriangle, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Pagination } from '@/Components/UI/Pagination';
import { formatDate , visitPage } from '@/lib/utils';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface PengumumanItem {
    id: number;
    slug: string;
    tipe: 'info' | 'penting' | 'urgent';
    judul: string;
    konten: string;
    tanggal_mulai: string | null;
    tanggal_selesai: string | null;
    created_at: string;
}

interface IndexProps {
    pengumuman: {
        data: PengumumanItem[];
        current_page: number;
        last_page: number;
        total: number;
        links?: any[];
    };
    filters: {
        tipe?: string | null;
    };
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-pengumuman" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-pengumuman)" />
    </svg>
);

export default function PengumumanIndex({ pengumuman, filters }: IndexProps) {
    const { t } = useTranslation();

    const handleFilterChange = (val: string) => {
        router.get(
            route('pengumuman.index'),
            val ? { tipe: val } : {},
            { preserveState: true }
        );
    };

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

    return (
        <PublicLayout>
            <Head>
                <title>Pusat Pengumuman & Edaran — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Kumpulan pengumuman resmi, edaran penting, dan instruksi sekolah bagi siswa, wali murid, dan masyarakat." />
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
                            <span className="text-gold-300 font-medium">Pengumuman</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Bell className="w-3.5 h-3.5" />
                            <span>Pemberitahuan Resmi Sekolah</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Pengumuman & Maklumat Resmi
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Sumber rilis resmi agenda akademik, administrasi sekolah, dan instruksi penting untuk seluruh warga sekolah.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Pills Bar */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
                        <button
                            onClick={() => handleFilterChange('')}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                !filters?.tipe
                                    ? 'bg-primary-600 text-white shadow-xs'
                                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                            }`}
                        >
                            Semua Pengumuman ({pengumuman.total})
                        </button>
                        <button
                            onClick={() => handleFilterChange('urgent')}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                filters?.tipe === 'urgent'
                                    ? 'bg-rose-600 text-white shadow-xs'
                                    : 'bg-neutral-100 hover:bg-rose-50 text-neutral-600'
                            }`}
                        >
                            Mendesak / Urgent
                        </button>
                        <button
                            onClick={() => handleFilterChange('penting')}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                filters?.tipe === 'penting'
                                    ? 'bg-amber-600 text-white shadow-xs'
                                    : 'bg-neutral-100 hover:bg-amber-50 text-neutral-600'
                            }`}
                        >
                            Penting
                        </button>
                        <button
                            onClick={() => handleFilterChange('info')}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                filters?.tipe === 'info'
                                    ? 'bg-blue-600 text-white shadow-xs'
                                    : 'bg-neutral-100 hover:bg-blue-50 text-neutral-600'
                            }`}
                        >
                            Informasi Umum
                        </button>
                    </div>
                </div>
            </section>

            {/* Pengumuman List Cards */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-5xl mx-auto px-6 sm:px-8">
                    {pengumuman.data && pengumuman.data.length > 0 ? (
                        <div className="space-y-6">
                            {pengumuman.data.map((item) => {
                                const badge = getTipeBadge(item.tipe);
                                const BadgeIcon = badge.icon;

                                return (
                                    <div
                                        key={item.id}
                                        className="group bg-white rounded-2xl border border-neutral-200/90 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row sm:items-start justify-between gap-6 hover:border-primary-300"
                                    >
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-3 mb-2.5">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${badge.classes}`}>
                                                    <BadgeIcon className="w-3.5 h-3.5" />
                                                    {badge.label}
                                                </span>
                                                <span className="text-xs text-neutral-400 flex items-center gap-1">
                                                    <Calendar className="w-3.5 h-3.5" />
                                                    {formatDate(item.created_at)}
                                                </span>
                                            </div>

                                            <h3 className="font-bold text-lg sm:text-xl text-neutral-900 group-hover:text-primary-600 transition-colors leading-snug">
                                                <Link href={`/pengumuman/${item.slug}`}>
                                                    {item.judul}
                                                </Link>
                                            </h3>

                                            <p className="mt-2 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                                                {item.konten.replace(/<[^>]*>?/gm, '')}
                                            </p>
                                        </div>

                                        <div className="shrink-0 self-end sm:self-center">
                                            <Link
                                                href={`/pengumuman/${item.slug}`}
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-100 hover:bg-primary-600 text-neutral-700 hover:text-white transition-all duration-200"
                                            >
                                                <span>Baca Maklumat</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}

                            {pengumuman.last_page > 1 && (
                                <div className="pt-8 flex justify-center">
                                    <Pagination currentPage={pengumuman.current_page} totalPages={pengumuman.last_page} onPageChange={visitPage} />
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <Bell className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Tidak Ada Pengumuman</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Belum ada pengumuman untuk kategori yang dipilih saat ini.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
