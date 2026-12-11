import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, Calendar, ArrowLeft, Image as ImageIcon, Eye, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Lightbox } from '@/Components/UI/Lightbox';
import { TiltCard } from '@/Components/UI/TiltCard';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface AlbumDetail {
    id: number;
    slug: string;
    title: string;
    description: string;
    event_date: string | null;
    formatted_date: string | null;
    photo_count: number;
    video_count?: number;
    thumbnail_url: string;
    photos: string[];
    videos?: Array<{ id: number; url: string; name: string }>;
}

interface DetailProps {
    album: AlbumDetail;
    jsonLd?: Record<string, any>[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-galeri-detail" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-galeri-detail)" />
    </svg>
);

export default function GaleriDetail({ album, jsonLd }: DetailProps) {
    const { t } = useTranslation();
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = (idx: number) => {
        setCurrentIndex(idx);
        setLightboxOpen(true);
    };

    return (
        <PublicLayout jsonLd={jsonLd}>
            <Head>
                <title>{`${album.title} — Galeri SMK Muhammadiyah Bligo`}</title>
                <meta name="description" content={album.description || album.title} />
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
                            <Link href="/galeri" className="hover:text-white transition-colors">
                                Galeri
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium truncate max-w-[200px]">
                                {album.title}
                            </span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="mb-4">
                            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-gold-300 border border-white/15 backdrop-blur-md flex items-center gap-1.5 shadow-xs">
                                <ImageIcon className="w-3.5 h-3.5 text-gold-400" />
                                {album.photo_count} Dokumentasi Foto
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.2] mb-6 tracking-tight max-w-3xl"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {album.title}
                        </motion.h1>

                        {album.formatted_date && (
                            <motion.div variants={fadeInUp} className="flex items-center gap-2 text-xs text-white/70">
                                <Calendar className="w-3.5 h-3.5 text-gold-400" />
                                <span>Tanggal Pelaksanaan: {album.formatted_date}</span>
                            </motion.div>
                        )}
                    </motion.div>
                </div>
            </section>

            {/* Photos Grid Section */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    {album.description && (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 sm:p-8 shadow-xs max-w-3xl mx-auto mb-12 text-center text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal">
                            {album.description}
                        </div>
                    )}

                    {album.photos && album.photos.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {album.photos.map((photo, idx) => (
                                <TiltCard key={idx} maxTilt={6} className="h-full">
                                    <div
                                        onClick={() => openLightbox(idx)}
                                        className="group aspect-4/3 relative rounded-2xl overflow-hidden bg-neutral-200 cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300"
                                    >
                                        <img
                                            src={photo}
                                            alt={`${album.title} - Foto ${idx + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <div className="w-11 h-11 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 transition-transform">
                                                <Eye className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                </TiltCard>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <ImageIcon className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Foto Belum Diunggah</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Belum ada berkas foto yang terdaftar dalam album ini.
                            </p>
                        </div>
                    )}

                    {album.videos && album.videos.length > 0 && (
                        <div className="mt-14">
                            <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mb-6">
                                Video Kegiatan ({album.videos.length})
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {album.videos.map((video) => (
                                    <div key={video.id} className="rounded-2xl overflow-hidden shadow-md border border-neutral-200 bg-black">
                                        <video
                                            src={video.url}
                                            controls
                                            preload="metadata"
                                            className="w-full h-auto max-h-[380px]"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-16 text-center">
                        <Link
                            href="/galeri"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-semibold transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali ke Galeri Kegiatan</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Lightbox Component */}
            {lightboxOpen && (
                <Lightbox
                    isOpen photos={album.photos}
                    currentIndex={currentIndex}
                    onClose={() => setLightboxOpen(false)}
                    onIndexChange={(newIdx: number) => setCurrentIndex(newIdx)}
                />
            )}
        </PublicLayout>
    );
}
