import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, MapPin, ArrowLeft, Download, Clock, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { format, parseISO, isSameDay } from 'date-fns';
import { id as idLocale, enUS as enLocale } from 'date-fns/locale';

interface AgendaDetailProps {
    agenda: any;
    jsonLd?: Record<string, any>[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-agenda-detail" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-agenda-detail)" />
    </svg>
);

export default function AgendaDetail({ agenda, jsonLd }: AgendaDetailProps) {
    const { t, i18n } = useTranslation();
    const currentLocale = i18n.language === 'en' ? enLocale : idLocale;

    const startDate = parseISO(agenda.tanggal_mulai);
    const endDate = agenda.tanggal_selesai ? parseISO(agenda.tanggal_selesai) : null;
    const isSame = endDate ? isSameDay(startDate, endDate) : true;

    return (
        <PublicLayout jsonLd={jsonLd}>
            <Head>
                <title>{`${agenda.judul} — SMK Muhammadiyah Bligo`}</title>
                <meta name="description" content={agenda.deskripsi || agenda.judul} />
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
                            <Link href="/agenda" className="hover:text-white transition-colors">
                                Agenda
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium truncate max-w-[200px]">
                                {agenda.judul}
                            </span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="mb-4">
                            <span
                                className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-xs backdrop-blur-md"
                                style={{
                                    backgroundColor: agenda.warna ? `${agenda.warna}E6` : '#003f87E6',
                                    color: '#ffffff',
                                }}
                            >
                                {agenda.tipe}
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.2] mb-6 tracking-tight max-w-3xl"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {agenda.judul}
                        </motion.h1>
                    </motion.div>
                </div>
            </section>

            {/* Content Details */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-4xl mx-auto px-6 sm:px-8">
                    {/* Schedule Card Strip */}
                    <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 shadow-sm -mt-24 relative z-20 mb-10">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-neutral-100">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                                    <Calendar className="w-6 h-6 stroke-[1.8]" />
                                </div>
                                <div>
                                    <p className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">Tanggal Kegiatan</p>
                                    <p className="text-sm sm:text-base font-bold text-neutral-900 mt-1">
                                        {format(startDate, 'dd MMMM yyyy', { locale: currentLocale })}
                                        {!isSame && endDate && ` — ${format(endDate, 'dd MMMM yyyy', { locale: currentLocale })}`}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-6">
                                <div className="w-12 h-12 rounded-2xl bg-gold-50 text-gold-600 flex items-center justify-center shrink-0">
                                    <Clock className="w-6 h-6 stroke-[1.8]" />
                                </div>
                                <div>
                                    <p className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">Waktu Pelaksanaan</p>
                                    <p className="text-sm sm:text-base font-bold text-neutral-900 mt-1">
                                        {format(startDate, 'HH:mm')} WIB s/d {endDate ? format(endDate, 'HH:mm') + ' WIB' : 'Selesai'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 pt-4 md:pt-0 md:pl-6">
                                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                    <MapPin className="w-6 h-6 stroke-[1.8]" />
                                </div>
                                <div>
                                    <p className="text-xs text-neutral-400 font-semibold uppercase tracking-wider">Tempat / Lokasi</p>
                                    <p className="text-sm sm:text-base font-bold text-neutral-900 mt-1">
                                        {agenda.tempat || 'Kampus SMK Muhammadiyah Bligo'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* ICS Calendar Download Button */}
                        <div className="mt-8 pt-6 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-4">
                            <p className="text-xs text-neutral-500">
                                Simpan agenda ini ke Google Calendar / Apple Calendar perangkat Anda.
                            </p>
                            <a
                                href={route('agenda.ics', { agenda: agenda.slug })}
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold text-xs transition-colors shadow-xs"
                            >
                                <Download className="w-4 h-4" />
                                <span>Unduh Kalender (.ics)</span>
                            </a>
                        </div>
                    </div>

                    {/* Deskripsi & Detail Acara */}
                    <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-10 shadow-xs mb-8">
                        <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-4">Deskripsi Lengkap Acara</h2>
                        <div
                            className="prose prose-sm sm:prose-base text-neutral-700 leading-relaxed font-normal"
                            dangerouslySetInnerHTML={{
                                __html: agenda.deskripsi || '<p>Tidak ada rincian keterangan tambahan untuk agenda ini.</p>',
                            }}
                        />
                    </div>

                    <div className="text-center">
                        <Link
                            href="/agenda"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-semibold transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali ke Jadwal Agenda</span>
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
