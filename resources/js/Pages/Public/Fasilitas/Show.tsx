import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowLeft, Building2, ImageIcon, Eye } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Lightbox } from '@/Components/UI/Lightbox';
import { fadeInUp, staggerContainer } from '@/lib/motion';

interface FasilitasPhoto {
    id: number;
    url: string;
    thumb_url: string;
    file_name: string;
}

interface FasilitasDetail {
    id: number;
    slug: string;
    kategori: 'ruang_praktik' | 'umum' | 'olahraga' | 'ibadah';
    nama: string;
    deskripsi: string | null;
    photos: FasilitasPhoto[];
}

interface Props {
    fasilitas: FasilitasDetail;
}

const KATEGORI_LABELS: Record<string, { id: string; en: string }> = {
    ruang_praktik: { id: 'Bengkel & Laboratorium', en: 'Workshops & Labs' },
    umum: { id: 'Fasilitas Umum', en: 'General Facilities' },
    olahraga: { id: 'Sarana Olahraga', en: 'Sports Facilities' },
    ibadah: { id: 'Sarana Ibadah', en: 'Worship Facilities' },
};

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-fasilitas-show" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-fasilitas-show)" />
    </svg>
);

export default function FasilitasShow({ fasilitas }: Props) {
    const { t, i18n } = useTranslation();
    const currentLocale = (i18n.language || 'id') as 'id' | 'en';

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    const photoUrls = fasilitas.photos.map((p) => p.url);

    const handleOpenLightbox = (index: number) => {
        setCurrentPhotoIndex(index);
        setLightboxOpen(true);
    };

    return (
        <PublicLayout>
            <Head>
                <title>{`${fasilitas.nama} — Fasilitas SMK Muhammadiyah Bligo`}</title>
                <meta name="description" content={fasilitas.deskripsi || fasilitas.nama} />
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
                            <Link href="/fasilitas" className="hover:text-white transition-colors">
                                Fasilitas
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium truncate max-w-[200px]">
                                {fasilitas.nama}
                            </span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="mb-4">
                            <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-white/10 text-gold-300 border border-white/15 backdrop-blur-md shadow-xs">
                                {KATEGORI_LABELS[fasilitas.kategori]?.[currentLocale] || fasilitas.kategori}
                            </span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.2] mb-6 tracking-tight max-w-3xl"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            {fasilitas.nama}
                        </motion.h1>
                    </motion.div>
                </div>
            </section>

            {/* Content Details & Photos */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-5xl mx-auto px-6 sm:px-8">
                    {fasilitas.deskripsi && (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-10 shadow-sm -mt-24 relative z-20 mb-12 text-sm sm:text-base text-neutral-700 leading-relaxed font-normal">
                            <h2 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 mb-4">Profil & Fungsi Sarana</h2>
                            <div dangerouslySetInnerHTML={{ __html: fasilitas.deskripsi }} />
                        </div>
                    )}

                    {/* Photos grid */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900">
                                Dokumentasi Sarana ({fasilitas.photos.length} Foto)
                            </h3>
                            <span className="text-xs text-neutral-500">Klik gambar untuk memperbesar</span>
                        </div>

                        {fasilitas.photos && fasilitas.photos.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {fasilitas.photos.map((photo, idx) => (
                                    <div
                                        key={photo.id || idx}
                                        onClick={() => handleOpenLightbox(idx)}
                                        className="group aspect-4/3 relative rounded-2xl overflow-hidden bg-neutral-200 cursor-pointer shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                    >
                                        <img
                                            src={photo.url}
                                            alt={`${fasilitas.nama} - Foto ${idx + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                                                <Eye className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                                <ImageIcon className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                                <h3 className="font-bold text-lg text-neutral-800">Foto Belum Diunggah</h3>
                                <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                    Dokumentasi foto sarana ini akan segera dilengkapi.
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="mt-16 text-center">
                        <Link
                            href="/fasilitas"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 text-xs font-semibold transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Kembali ke Daftar Fasilitas</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Lightbox Component */}
            {lightboxOpen && (
                <Lightbox
                    isOpen photos={photoUrls}
                    currentIndex={currentPhotoIndex}
                    onClose={() => setLightboxOpen(false)}
                    onIndexChange={(newIdx: number) => setCurrentPhotoIndex(newIdx)}
                />
            )}
        </PublicLayout>
    );
}
