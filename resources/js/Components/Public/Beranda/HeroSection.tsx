import React, { useRef } from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Sparkles, GraduationCap, ShieldCheck, Award, Users, ChevronDown } from 'lucide-react';
import { heroStagger, fadeInUp } from '@/lib/motion';
import { MagneticButton } from '@/Components/UI/MagneticButton';
import { TiltCard } from '@/Components/UI/TiltCard';

function HeroMeshPattern({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            viewBox="0 0 1440 900"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
        >
            <path
                d="M-100,100 C300,300 700,-50 1200,150 C1400,230 1500,100 1600,200"
                fill="none"
                stroke="var(--color-gold-500)"
                strokeWidth="1.5"
                strokeOpacity="0.3"
            />
            <path
                d="M-50,150 C350,350 750,0 1250,200 C1450,280 1550,150 1650,250"
                fill="none"
                stroke="var(--color-gold-500)"
                strokeWidth="1"
                strokeOpacity="0.2"
            />
            <path
                d="M0,220 C400,370 800,70 1440,270"
                fill="none"
                stroke="var(--color-gold-500)"
                strokeWidth="1"
                strokeOpacity="0.1"
            />
            <path
                d="M0,500 C500,300 900,600 1440,400"
                fill="none"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.15"
            />
            <path
                d="M0,520 C500,320 900,620 1440,420"
                fill="none"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.05"
            />
        </svg>
    );
}

export interface HeroSectionProps {
    kontenHero?: Record<string, string>;
    spmbUrl?: string;
}

export function HeroSection({ kontenHero, spmbUrl }: HeroSectionProps) {
    const { t } = useTranslation();
    const heroRef = useRef<HTMLDivElement>(null);
    const { scrollY } = useScroll();
    const heroImageY = useTransform(scrollY, [0, 600], [0, -100]);

    return (
        <section
            ref={heroRef}
            id="beranda-hero"
            className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden pt-20 pb-16 lg:py-28"
            aria-label="Hero section"
        >
            {/* Background Image with Parallax & Depth */}
            <motion.div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{ y: heroImageY }}
            >
                <Head>
                    <link rel="preload" as="image" href="/smuhblig/smk.jpg" fetchPriority="high" />
                </Head>
                <img
                    src="/smuhblig/smk.jpg"
                    alt="Kampus SMK Muhammadiyah Bligo"
                    className="w-full h-full object-cover scale-105 filter brightness-[0.75] contrast-[1.08]"
                    width={1440}
                    height={682}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                />
            </motion.div>

            {/* Premium Rich Dual Gradients */}
            <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                    background:
                        'linear-gradient(105deg, rgba(0, 31, 77, 0.94) 0%, rgba(0, 45, 107, 0.88) 45%, rgba(0, 63, 135, 0.70) 80%, rgba(0, 31, 77, 0.85) 100%)',
                }}
            />
            <div className="absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--color-gold-500)_0%,_transparent_55%)] opacity-20 pointer-events-none" />

            {/* Modern Mesh Overlays */}
            <div className="absolute inset-0 z-10 pointer-events-none">
                <HeroMeshPattern className="w-full h-full opacity-60 mix-blend-screen" />
            </div>

            {/* Hero Main Grid Container */}
            <div className="relative z-20 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
                    
                    {/* Left Column: Headline, Copy & CTAs */}
                    <motion.div
                        variants={heroStagger}
                        initial="hidden"
                        animate="visible"
                        className="lg:col-span-7 xl:col-span-8 max-w-3xl"
                    >
                        {/* Premium Eyebrow Badge */}
                        <motion.div variants={fadeInUp} className="mb-6 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gold-300 font-sans text-xs font-semibold tracking-wider uppercase shadow-xs">
                                <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                                {kontenHero?.eyebrow || 'Pusat Keunggulan Vokasi Islami'}
                            </span>
                            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-white/70">
                                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                                Terakreditasi Unggul & Siap Kerja
                            </span>
                        </motion.div>

                        {/* Grand Hero Headline */}
                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif font-extrabold text-white leading-[1.12] mb-6 tracking-tight text-3xl sm:text-5xl lg:text-6xl"
                            style={{
                                fontFamily: 'Playfair Display, Georgia, serif',
                            }}
                            dangerouslySetInnerHTML={{
                                __html: kontenHero?.headline || 'Mencetak Generasi <span class="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-amber-200">Kompeten & Berkarakter</span> Mulia',
                            }}
                        />

                        {/* Subheadline with optimal typographic contrast */}
                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/85 mb-8 leading-relaxed max-w-2xl font-normal"
                            dangerouslySetInnerHTML={{
                                __html:
                                    kontenHero?.subheadline ||
                                    'Pilihan utama pendidikan kejuruan berwawasan global dengan kurikulum terpadu industri, sarana modern, dan pembinaan akhlak karimah di Pekalongan.',
                            }}
                        />

                        {/* Interactive Action CTAs with Magnetic Kinetics */}
                        <motion.div
                            variants={fadeInUp}
                            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
                        >
                            {spmbUrl ? (
                                <MagneticButton strength={0.2}>
                                    <a
                                        href={spmbUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        id="hero-cta-daftar"
                                        className="group inline-flex justify-center items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-neutral-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 shadow-lg hover:shadow-gold-500/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0"
                                    >
                                        <span>{kontenHero?.cta_primer_label || 'Daftar SPMB Online'}</span>
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </a>
                                </MagneticButton>
                            ) : (
                                <MagneticButton strength={0.2}>
                                    <Link
                                        href="/kontak"
                                        className="group inline-flex justify-center items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm sm:text-base text-neutral-950 bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 shadow-lg hover:shadow-gold-500/25 transition-all duration-300 transform hover:-translate-y-0.5"
                                    >
                                        <span>Pendaftaran Siswa Baru</span>
                                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </Link>
                                </MagneticButton>
                            )}

                            <MagneticButton strength={0.15}>
                                <Link
                                    href="/jurusan"
                                    className="inline-flex justify-center items-center gap-2 px-7 py-4 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-all duration-200"
                                >
                                    <GraduationCap className="w-5 h-5 text-gold-300" />
                                    <span>{kontenHero?.cta_sekunder_label || 'Jelajahi Jurusan'}</span>
                                </Link>
                            </MagneticButton>
                        </motion.div>

                        {/* Trust markers indicator */}
                        <motion.div
                            variants={fadeInUp}
                            className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center gap-6 text-xs text-white/70"
                        >
                            <div className="flex items-center gap-2">
                                <Award className="w-4 h-4 text-gold-400" />
                                <span>5 Konsentrasi Keahlian Unggulan</span>
                            </div>
                            <div className="w-1 h-1 rounded-full bg-white/30 hidden sm:block" />
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-primary-300" />
                                <span>Kemitraan Luas dengan DUDI Nasional</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Column: Visual Highlight Card / 3D Tilt Glassmorphism Panel */}
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="lg:col-span-5 xl:col-span-4"
                    >
                        <TiltCard maxTilt={6}>
                            <div className="relative rounded-3xl bg-gradient-to-b from-white/15 to-white/5 border border-white/20 backdrop-blur-xl p-6 sm:p-7 shadow-2xl overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/20 rounded-full blur-2xl -z-0" />

                                <div className="relative z-10 space-y-5">
                                    <div className="flex items-center justify-between pb-4 border-b border-white/15">
                                        <div>
                                            <p className="text-xs uppercase tracking-wider text-gold-300 font-bold">Penerimaan Siswa Baru</p>
                                            <h2 className="text-lg font-bold text-white mt-0.5">Tahun Ajaran 2026/2027</h2>
                                        </div>
                                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 animate-pulse">
                                            Gelombang Buka
                                        </span>
                                    </div>

                                    <div className="space-y-3.5 text-xs text-white/80">
                                        <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                                            <div className="w-7 h-7 rounded-lg bg-gold-500/20 text-gold-300 flex items-center justify-center shrink-0">
                                                1
                                            </div>
                                            <div>
                                                <p className="font-semibold text-white">Akreditasi Sekolah A</p>
                                                <p className="text-[11px] text-white/60 mt-0.5">Standar mutu pendidikan vokasi teruji dan tersertifikasi.</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                                            <div className="w-7 h-7 rounded-lg bg-primary-400/20 text-primary-200 flex items-center justify-center shrink-0">
                                                2
                                            </div>
                                            <div>
                                                <p className="font-semibold text-white">Teaching Factory & BKK Aktif</p>
                                                <p className="text-[11px] text-white/60 mt-0.5">Penyaluran magang & kerja langsung ke puluhan mitra industri.</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                                            <div className="w-7 h-7 rounded-lg bg-emerald-400/20 text-emerald-200 flex items-center justify-center shrink-0">
                                                3
                                            </div>
                                            <div>
                                                <p className="font-semibold text-white">Beasiswa Prestasi & Tahfidz</p>
                                                <p className="text-[11px] text-white/60 mt-0.5">Dukungan penuh untuk siswa berprestasi akademik & non-akademik.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-2">
                                        <Link
                                            href="/tentang"
                                            className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
                                        >
                                            Pelajari Profil Sekolah Lebih Lanjut
                                            <ArrowRight className="w-3.5 h-3.5" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </TiltCard>
                    </motion.div>

                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1.5 opacity-60 hover:opacity-100 transition-opacity">
                <span className="text-[10px] uppercase tracking-widest text-white/60 font-medium">Gulir ke bawah</span>
                <ChevronDown className="w-4 h-4 text-gold-400 animate-bounce" />
            </div>
        </section>
    );
}
