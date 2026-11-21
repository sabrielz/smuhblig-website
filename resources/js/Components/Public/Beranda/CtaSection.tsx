import React from 'react';
import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, PhoneCall, GraduationCap } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/lib/motion';

const GeometricPattern = () => (
    <svg
        className="hidden md:block absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern
                id="geo-pattern-beranda-cta"
                x="0"
                y="0"
                width="80"
                height="80"
                patternUnits="userSpaceOnUse"
            >
                <polygon
                    points="40,4 76,22 76,58 40,76 4,58 4,22"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                />
                <polygon
                    points="40,16 64,28 64,52 40,64 16,52 16,28"
                    fill="none"
                    stroke="white"
                    strokeWidth="0.5"
                />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-beranda-cta)" />
    </svg>
);

export interface CtaSectionProps {
    kontenCtaAkhir?: Record<string, string>;
    spmbUrl?: string;
}

export function CtaSection({ kontenCtaAkhir, spmbUrl }: CtaSectionProps) {
    return (
        <section
            id="beranda-cta"
            className="relative overflow-hidden py-24 lg:py-32 bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white"
            aria-label="Call to action pendaftaran"
        >
            <GeometricPattern />

            {/* Radiant decorative orbs */}
            <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl z-10 pointer-events-none bg-gold-500/15" />
            <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl z-10 pointer-events-none bg-primary-500/30" />
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

            {/* Gold top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 z-20 bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

            <div className="relative z-20 max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    {/* Eyebrow Pill */}
                    <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 font-sans text-xs font-semibold tracking-wider uppercase mb-6">
                        <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                        <span>{kontenCtaAkhir?.label || 'Mulai Langkah Sukses Masa Depan'}</span>
                    </motion.div>

                    {/* Grand Headline */}
                    <motion.h2
                        variants={fadeInUp}
                        className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                        style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        dangerouslySetInnerHTML={{
                            __html:
                                kontenCtaAkhir?.headline ||
                                'Siap Menjadi Generasi <span class="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200">Ahli & Berakhlak?</span>',
                        }}
                    />

                    {/* Subheadline Copy */}
                    <motion.p
                        variants={fadeInUp}
                        className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-10 font-normal"
                        dangerouslySetInnerHTML={{
                            __html:
                                kontenCtaAkhir?.subheadline ||
                                'Bergabunglah bersama keluarga besar SMK Muhammadiyah Bligo. Dapatkan bimbingan vokasi terbaik, fasilitas industri terdepan, dan lingkungan islami yang menopang masa depan cemerlang.',
                        }}
                    />

                    {/* Button Group */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        {spmbUrl ? (
                            <a
                                href={spmbUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex justify-center items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-neutral-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 shadow-xl hover:shadow-gold-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                            >
                                <span>{kontenCtaAkhir?.tombol_label || 'Daftar SPMB Online Sekarang'}</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </a>
                        ) : (
                            <Link
                                href="/kontak"
                                className="group inline-flex justify-center items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-neutral-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 shadow-xl hover:shadow-gold-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                            >
                                <span>Konsultasi Pendaftaran Siswa</span>
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        )}

                        <Link
                            href="/kontak"
                            className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-colors"
                        >
                            <PhoneCall className="w-4 h-4 text-gold-300" />
                            <span>Hubungi Panitia SPMB</span>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
export default CtaSection;
