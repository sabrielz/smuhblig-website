import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Trophy, ArrowRight, Award, Calendar, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { staggerContainer, fadeInUp } from '@/lib/motion';

export interface PrestasiItem {
    id: number;
    slug: string;
    judul: string;
    ringkasan: string | null;
    tingkat_label: string;
    tahun: number;
    foto_url: string | null;
}

export interface PrestasiSectionProps {
    prestasiTerbaru: PrestasiItem[];
}

export function PrestasiSection({ prestasiTerbaru }: PrestasiSectionProps) {
    const { t } = useTranslation();

    if (!prestasiTerbaru || prestasiTerbaru.length === 0) return null;

    return (
        <section
            id="beranda-prestasi"
            className="py-24 lg:py-32 bg-white relative overflow-hidden"
            aria-label="Prestasi Siswa Terbaru"
        >
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
                >
                    <div className="max-w-2xl">
                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-50 border border-gold-200/80 text-gold-700 font-sans text-xs font-semibold tracking-wider uppercase mb-3">
                            <Trophy className="w-3.5 h-3.5 text-gold-600" />
                            <span>Kiprah & Kebanggaan</span>
                        </motion.div>
                        <motion.h2
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.15]"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Jejak Juara Generasi Unggul
                        </motion.h2>
                        <motion.p
                            variants={fadeInUp}
                            className="mt-3 text-base text-neutral-600 leading-relaxed font-normal"
                        >
                            Dedikasi, bakat, dan kerja keras peserta didik SMK Muhammadiyah Bligo yang menorehkan kebanggaan di tingkat daerah, provinsi, hingga nasional.
                        </motion.p>
                    </div>

                    <motion.div variants={fadeInUp} className="shrink-0">
                        <Link
                            href="/prestasi"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200/90 hover:border-gold-500 bg-neutral-50 hover:bg-gold-50 text-neutral-800 hover:text-gold-800 text-xs sm:text-sm font-semibold transition-all duration-200"
                        >
                            <span>Semua Prestasi</span>
                            <ChevronRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                </motion.div>

                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {prestasiTerbaru.map((p) => (
                        <motion.div
                            key={p.id}
                            variants={fadeInUp}
                            className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-xl overflow-hidden flex flex-col group transition-all duration-300 hover:-translate-y-1.5"
                        >
                            <Link href={`/prestasi/${p.slug}`} className="block relative aspect-16/10 bg-neutral-100 overflow-hidden">
                                {p.foto_url ? (
                                    <img
                                        src={p.foto_url}
                                        alt={p.judul}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary-900 to-primary-700 text-white p-4 text-center">
                                        <Trophy className="w-12 h-12 text-gold-400 mb-2 stroke-[1.5]" />
                                        <span className="text-xs font-semibold opacity-80">Dokumentasi Penghargaan</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                
                                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-primary-900 backdrop-blur-md shadow-xs flex items-center gap-1.5">
                                    <Award className="w-3.5 h-3.5 text-gold-500" />
                                    {p.tingkat_label}
                                </span>

                                <span className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-black/60 text-white backdrop-blur-md flex items-center gap-1">
                                    <Calendar className="w-3 h-3 text-gold-400" />
                                    {p.tahun}
                                </span>
                            </Link>

                            <div className="p-6 flex flex-col flex-1">
                                <h3 className="font-bold text-base sm:text-lg text-neutral-900 line-clamp-2 leading-snug group-hover:text-primary-600 transition-colors">
                                    <Link href={`/prestasi/${p.slug}`}>
                                        {p.judul}
                                    </Link>
                                </h3>

                                {p.ringkasan && (
                                    <p className="mt-2 text-xs sm:text-sm text-neutral-500 line-clamp-2 leading-relaxed flex-1">
                                        {p.ringkasan}
                                    </p>
                                )}

                                <div className="mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-primary-600 group-hover:text-primary-700">
                                    <span>Baca Berita Juara</span>
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
export default PrestasiSection;
