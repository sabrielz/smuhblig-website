import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Sparkles } from 'lucide-react';
import { JurusanCard } from '@/Components/UI/JurusanCard';
import { staggerContainer, fadeInUp } from '@/lib/motion';

export interface JurusanItem {
    kode: string;
    slug: string;
    nama: string;
    tagline: string;
    deskripsi: string;
    color_start: string;
    color_end: string;
    icon_name: string;
}

export interface JurusanSectionProps {
    jurusan: JurusanItem[];
    kontenJurusan?: Record<string, string>;
}

export function JurusanSection({ jurusan, kontenJurusan }: JurusanSectionProps) {
    return (
        <section
            id="beranda-jurusan"
            className="py-24 lg:py-32 bg-neutral-50 relative overflow-hidden"
            aria-label="Program keahlian"
        >
            {/* Subtle background decoration */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-neutral-300 to-transparent" />
            <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-primary-100/40 blur-3xl pointer-events-none" />
            <div className="absolute bottom-10 -left-40 w-96 h-96 rounded-full bg-gold-100/40 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
                >
                    <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-50 border border-primary-200/60 text-primary-700 font-sans text-xs font-semibold tracking-wider uppercase mb-4">
                        <Sparkles className="w-3.5 h-3.5 text-primary-600" />
                        <span>{kontenJurusan?.label || 'Kompetensi Masa Depan'}</span>
                    </motion.div>

                    <motion.h2
                        variants={fadeInUp}
                        className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]"
                        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                    >
                        {kontenJurusan?.headline || '5 Program Keahlian Unggulan'}
                    </motion.h2>

                    <motion.p
                        variants={fadeInUp}
                        className="mt-4 text-base sm:text-lg text-neutral-600 leading-relaxed font-normal"
                    >
                        {kontenJurusan?.subheadline || 'Dirancang selaras dengan kebutuhan dunia usaha dan industri terkini, dilengkapi sarana bengkel modern dan sertifikasi kompetensi resmi.'}
                    </motion.p>
                </motion.div>

                {/* Grid 3 + 2 layout with visual equilibrium */}
                {jurusan.length > 0 ? (
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                        className="space-y-6 lg:space-y-8"
                    >
                        {/* Row 1: max 3 cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                            {jurusan.slice(0, 3).map((j) => (
                                <motion.div key={j.kode} variants={fadeInUp}>
                                    <JurusanCard jurusan={j} className="h-72 lg:h-80" />
                                </motion.div>
                            ))}
                        </div>

                        {/* Row 2: remaining 2 cards centered */}
                        {jurusan.length > 3 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
                                {jurusan.slice(3, 5).map((j) => (
                                    <motion.div key={j.kode} variants={fadeInUp}>
                                        <JurusanCard jurusan={j} className="h-72 lg:h-80" />
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <p className="text-center text-neutral-400 py-12">Data program keahlian belum tersedia.</p>
                )}

                {/* Bottom Explorer Action Link */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="mt-14 text-center"
                >
                    <Link
                        href="/jurusan"
                        className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-white hover:bg-neutral-50 border border-neutral-200/90 hover:border-primary-400 text-neutral-800 hover:text-primary-600 font-semibold text-sm shadow-xs hover:shadow-sm transition-all duration-200"
                    >
                        <span>Lihat Rincian Kurikulum & Fasilitas Praktik</span>
                        <ArrowRight className="w-4 h-4 text-primary-600 transition-transform group-hover:translate-x-1" />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
