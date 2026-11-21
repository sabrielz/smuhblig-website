import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, Eye, Play, ImageIcon, Video as VideoIcon, ExternalLink, Sparkles, Calendar } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import type { Pengaturan } from '@/types';
import { TiltCard } from '@/Components/UI/TiltCard';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface GalleryItem {
    id: number;
    slug: string;
    title: string;
    description: string;
    event_date: string | null;
    formatted_date: string | null;
    photo_count: number;
    thumbnail_url: string;
    photos: string[];
}

interface VideoPublicItem {
    id: number;
    youtube_id: string;
    thumbnail_url: string;
    watch_url: string;
    judul: string;
    galeri_id: number | null;
    galeri_title: string | null;
}

interface GaleriProps {
    pengaturan: Pengaturan;
    galleries: GalleryItem[];
    videos?: VideoPublicItem[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-galeri" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-galeri)" />
    </svg>
);

export default function Galeri({ pengaturan, galleries, videos = [] }: GaleriProps) {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState<'foto' | 'video'>('foto');

    return (
        <PublicLayout>
            <Head>
                <title>Galeri Dokumentasi & Video — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Album foto kegiatan, workshop kejuruan, dan dokumentasi video resmi SMK Muhammadiyah Bligo." />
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
                            <span className="text-gold-300 font-medium">Galeri Sekolah</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <ImageIcon className="w-3.5 h-3.5" />
                            <span>Dokumentasi Visual & Kegiatan</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Rekam Jejak Momen & Prestasi
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Menyaksikan geliat aktivitas belajar, kreativitas siswa, praktek kejuruan industri, serta kebersamaan warga SMK Muhammadiyah Bligo.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Filter Tabs */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setActiveTab('foto')}
                            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                                activeTab === 'foto'
                                    ? 'bg-primary-600 text-white shadow-xs'
                                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                            }`}
                        >
                            <ImageIcon className="w-4 h-4" />
                            <span>Foto Kegiatan ({galleries.length})</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('video')}
                            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                                activeTab === 'video'
                                    ? 'bg-primary-600 text-white shadow-xs'
                                    : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                            }`}
                        >
                            <VideoIcon className="w-4 h-4" />
                            <span>Video YouTube ({videos.length})</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Main Content Gallery */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {activeTab === 'foto' ? (
                        galleries.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {galleries.map((album) => (
                                    <TiltCard key={album.id} maxTilt={5} className="h-full">
                                        <div className="group bg-white rounded-3xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                                            <Link href={`/galeri/${album.slug}`} className="block aspect-16/10 relative overflow-hidden bg-neutral-100">
                                                <img
                                                    src={album.thumbnail_url}
                                                    alt={album.title}
                                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                                                    loading="lazy"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                                                
                                                <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-xs font-bold bg-black/60 text-white backdrop-blur-md flex items-center gap-1.5 border border-white/15">
                                                    <ImageIcon className="w-3.5 h-3.5 text-gold-400" />
                                                    {album.photo_count} Foto
                                                </span>

                                                {album.formatted_date && (
                                                    <span className="absolute bottom-3.5 left-3.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/90 text-neutral-800 backdrop-blur-md flex items-center gap-1.5 shadow-2xs">
                                                        <Calendar className="w-3 h-3 text-primary-600" />
                                                        {album.formatted_date}
                                                    </span>
                                                )}
                                            </Link>

                                            <div className="p-6 flex flex-col flex-1 justify-between">
                                                <div>
                                                    <h3 className="font-bold text-lg text-neutral-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                                                        <Link href={`/galeri/${album.slug}`}>
                                                            {album.title}
                                                        </Link>
                                                    </h3>
                                                    {album.description && (
                                                        <p className="mt-2 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed">
                                                            {album.description}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-primary-600">
                                                    <span>Buka Album Foto</span>
                                                    <Eye className="w-4 h-4 transition-transform group-hover:scale-110" />
                                                </div>
                                            </div>
                                        </div>
                                    </TiltCard>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                                <ImageIcon className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                                <h3 className="font-bold text-lg text-neutral-800">Album Foto Belum Tersedia</h3>
                                <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                    Dokumentasi foto kegiatan sekolah akan segera diperbarui.
                                </p>
                            </div>
                        )
                    ) : (
                        videos.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {videos.map((vid) => (
                                    <div
                                        key={vid.id}
                                        className="group bg-white rounded-2xl border border-neutral-200/90 overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1.5"
                                    >
                                        <a
                                            href={vid.watch_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="block aspect-16/10 relative overflow-hidden bg-neutral-900"
                                        >
                                            <img
                                                src={vid.thumbnail_url}
                                                alt={vid.judul}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 opacity-85 group-hover:opacity-100"
                                                loading="lazy"
                                            />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-14 h-14 rounded-full bg-red-600/90 group-hover:bg-red-600 text-white flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                                                    <Play className="w-6 h-6 fill-current ml-0.5" />
                                                </div>
                                            </div>
                                        </a>

                                        <div className="p-6 flex flex-col flex-1 justify-between">
                                            <div>
                                                <h3 className="font-bold text-base sm:text-lg text-neutral-900 line-clamp-2 leading-snug">
                                                    {vid.judul}
                                                </h3>
                                                {vid.galeri_title && (
                                                    <span className="inline-block mt-2 text-xs font-semibold text-primary-600 bg-primary-50 px-2.5 py-0.5 rounded-full">
                                                        {vid.galeri_title}
                                                    </span>
                                                )}
                                            </div>

                                            <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-red-600">
                                                <span>Tonton di YouTube</span>
                                                <ExternalLink className="w-4 h-4" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                                <VideoIcon className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                                <h3 className="font-bold text-lg text-neutral-800">Video Belum Tersedia</h3>
                                <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                    Tayangan video YouTube resmi sekolah akan segera ditambahkan.
                                </p>
                            </div>
                        )
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
