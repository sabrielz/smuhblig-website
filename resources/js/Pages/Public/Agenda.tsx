import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, MapPin, ArrowRight, Sparkles, Clock, CalendarDays } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { format, parseISO, isSameDay } from 'date-fns';
import { id as idLocale, enUS as enLocale } from 'date-fns/locale';

interface ContentItem {
    id: number;
    slug: string;
    tanggal_mulai: string;
    tanggal_selesai: string | null;
    warna: string;
    tipe: string;
    tempat?: string | null;
    translations: {
        id: any;
        en: any;
    };
}

interface FilterOption {
    bulan: number;
    tahun: number;
    label_id: string;
    label_en: string;
    value: string;
}

interface AgendaProps {
    agendasGrouped: Record<string, ContentItem[]>;
    filterOptions: FilterOption[];
    activeFilter: string | null;
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-agenda" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <rect x="20" y="20" width="40" height="40" fill="none" stroke="white" strokeWidth="1" transform="rotate(45 40 40)" />
                <circle cx="40" cy="40" r="10" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-agenda)" />
    </svg>
);

export default function Agenda({ agendasGrouped, filterOptions, activeFilter }: AgendaProps) {
    const { t, i18n } = useTranslation();
    const currentLocale = i18n.language === 'en' ? enLocale : idLocale;

    const handleFilterChange = (val: string) => {
        router.get(
            route('agenda.index'),
            val ? { periode: val } : {},
            { preserveState: true }
        );
    };

    const hasAgendas = Object.keys(agendasGrouped).length > 0;

    return (
        <PublicLayout>
            <Head>
                <title>Kalender Agenda & Kegiatan — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Jadwal kalender akademik, ujian, perlombaan, dan kegiatan resmi SMK Muhammadiyah Bligo." />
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
                            <span className="text-gold-300 font-medium">Agenda Sekolah</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <CalendarDays className="w-3.5 h-3.5" />
                            <span>Kalender Kegiatan Akademik</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Agenda & Perhelatan Sekolah
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Pantau jadwal ujian, peringatan hari besar islam/nasional, workshop kejuruan, dan perhelatan resmi SMK Muhammadiyah Bligo.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Periode Bar */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
                        <button
                            onClick={() => handleFilterChange('')}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                !activeFilter
                                    ? 'bg-primary-600 text-white shadow-xs'
                                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                            }`}
                        >
                            Semua Agenda
                        </button>
                        {filterOptions.map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => handleFilterChange(opt.value)}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                                    activeFilter === opt.value
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                {i18n.language === 'en' ? opt.label_en : opt.label_id}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Agenda Timeline List Section */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-5xl mx-auto px-6 sm:px-8">
                    {hasAgendas ? (
                        <div className="space-y-12">
                            {Object.entries(agendasGrouped).map(([monthGroup, items]) => (
                                <div key={monthGroup} className="space-y-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-3 h-3 rounded-full bg-gold-500 shadow-xs" />
                                        <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
                                            {monthGroup}
                                        </h2>
                                        <div className="flex-1 h-px bg-neutral-200" />
                                    </div>

                                    <div className="grid grid-cols-1 gap-4">
                                        {items.map((agenda) => {
                                            const trans = (agenda.translations as Record<string, ContentItem["translations"]["id"]>)?.[i18n.language] || agenda.translations?.id;
                                            const startDate = parseISO(agenda.tanggal_mulai);
                                            const dayNumber = format(startDate, 'dd');
                                            const dayName = format(startDate, 'EEEE', { locale: currentLocale });

                                            return (
                                                <div
                                                    key={agenda.id}
                                                    className="group bg-white rounded-2xl border border-neutral-200/90 p-5 sm:p-6 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-primary-300"
                                                >
                                                    <div className="flex items-start gap-5 min-w-0">
                                                        {/* Date Badge */}
                                                        <div className="w-16 h-16 rounded-2xl bg-primary-50 text-primary-900 border border-primary-200/60 flex flex-col items-center justify-center shrink-0 shadow-2xs group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                                                            <span className="text-xl sm:text-2xl font-extrabold leading-none">{dayNumber}</span>
                                                            <span className="text-[10px] uppercase font-bold tracking-wider mt-0.5 opacity-80">{dayName.slice(0, 3)}</span>
                                                        </div>

                                                        {/* Title & Metadata */}
                                                        <div className="min-w-0">
                                                            <span
                                                                className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-1.5"
                                                                style={{
                                                                    backgroundColor: agenda.warna ? `${agenda.warna}15` : '#003f8715',
                                                                    color: agenda.warna || '#003f87',
                                                                }}
                                                            >
                                                                {agenda.tipe}
                                                            </span>

                                                            <h3 className="font-bold text-base sm:text-lg text-neutral-900 truncate group-hover:text-primary-600 transition-colors">
                                                                <Link href={`/agenda/${agenda.slug}`}>
                                                                    {trans?.judul || 'Kegiatan Sekolah'}
                                                                </Link>
                                                            </h3>

                                                            <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-500 mt-1.5">
                                                                <div className="flex items-center gap-1">
                                                                    <Clock className="w-3.5 h-3.5 text-neutral-400" />
                                                                    <span>{format(startDate, 'HH:mm')} WIB</span>
                                                                </div>

                                                                {agenda.tempat && (
                                                                    <div className="flex items-center gap-1">
                                                                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                                                                        <span>{agenda.tempat}</span>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Detail Link Button */}
                                                    <div className="shrink-0 self-end sm:self-center">
                                                        <Link
                                                            href={`/agenda/${agenda.slug}`}
                                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-neutral-100 hover:bg-primary-600 text-neutral-700 hover:text-white transition-all duration-200"
                                                        >
                                                            <span>Rincian</span>
                                                            <ArrowRight className="w-3.5 h-3.5" />
                                                        </Link>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <CalendarDays className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Tidak Ada Agenda Terjadwal</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Belum ada kalender kegiatan untuk periode yang Anda pilih.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
