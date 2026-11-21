import { usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Check, Star, Lightbulb, RefreshCw, ChevronRight, User, BookOpen, Users, Briefcase, Award, ShieldCheck, Heart, Sparkles, Building2 } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import type { SharedProps, Pengaturan } from '@/types';
import { TextRevealScroll } from '@/Components/UI/TextRevealScroll';
import { TiltCard } from '@/Components/UI/TiltCard';
import {
    fadeInUp,
    fadeIn,
    staggerContainer,
    scaleIn,
    slideFromLeft,
    slideFromRight,
} from '@/lib/motion';

interface TentangProps {
    pengaturan: Pengaturan;
    kontenHero?: Record<string, string>;
    kontenProfil?: Record<string, string>;
    kontenVisiMisi?: Record<string, string>;
    kontenNilai?: Record<string, string>;
    strukturOrganisasi?: any;
}

// Geometric Pattern SVG (Islamic-inspired)
const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-tentang" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-tentang)" />
    </svg>
);

export default function Tentang({
    pengaturan,
    kontenHero,
    kontenProfil,
    kontenVisiMisi,
    kontenNilai,
    strukturOrganisasi,
}: TentangProps) {
    const { t } = useTranslation();

    const nilaiUtama = [
        {
            title: 'Integritas & Akhlak',
            desc: 'Menanamkan nilai-nilai keislaman dan kejujuran sebagai pondasi utama pembentukan karakter siswa.',
            icon: ShieldCheck,
            color: 'bg-primary-50 text-primary-600',
        },
        {
            title: 'Keunggulan Kompetensi',
            desc: 'Fokus pada penguasaan keterampilan teknis berstandar industri dengan sertifikasi resmi nasional.',
            icon: Award,
            color: 'bg-gold-50 text-gold-600',
        },
        {
            title: 'Inovasi & Adaptasi',
            desc: 'Mendorong daya cipta, inovasi teknologi terapan, dan kesiapan menghadapi dinamika era digital.',
            icon: Lightbulb,
            color: 'bg-purple-50 text-purple-600',
        },
        {
            title: 'Jiwa Wirausaha',
            desc: 'Membina kemandirian dan etos kewirausahaan agar lulusan mampu membuka lapangan kerja baru.',
            icon: Briefcase,
            color: 'bg-emerald-50 text-emerald-600',
        },
    ];

    return (
        <PublicLayout>
            {/* 1. HERO SECTION */}
            <section className="relative bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white overflow-hidden min-h-[46vh] flex items-center py-24 lg:py-28">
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
                            <a href="/" className="hover:text-white transition-colors">
                                {t('nav.home') || 'Beranda'}
                            </a>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium">Tentang Kami</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Mengenal Lebih Dekat</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                            dangerouslySetInnerHTML={{
                                __html: kontenHero?.headline || 'Sejarah, Visi, <span class="text-gold-400">dan Misi</span> Mulia Kami',
                            }}
                        />

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            {kontenHero?.subheadline || 'Perjalanan panjang dedikasi SMK Muhammadiyah Bligo dalam mendidik generasi muda menjadi insan berakhlak karimah dan profesional di bidang teknologi & bisnis.'}
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* 2. PROFIL & SEJARAH SINGKAT */}
            <section className="py-20 lg:py-28 bg-white relative">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        <div className="lg:col-span-6 relative">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-4/3 bg-neutral-100 border border-neutral-200">
                                <img
                                    src="/smuhblig/smk.jpg"
                                    alt="Gedung Kampus SMK Muhammadiyah Bligo"
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                                <div className="absolute bottom-6 left-6 right-6 text-white">
                                    <span className="text-xs font-bold uppercase tracking-wider text-gold-300">Kampus Utama</span>
                                    <p className="text-lg font-bold">SMK Muhammadiyah Bligo Pekalongan</p>
                                </div>
                            </div>
                            <div className="absolute -bottom-6 -right-6 hidden sm:flex items-center gap-4 bg-primary-900 text-white p-5 rounded-2xl shadow-xl border border-primary-700/60 max-w-xs">
                                <Award className="w-10 h-10 text-gold-400 shrink-0" />
                                <div>
                                    <p className="text-xs text-white/70 uppercase tracking-wider font-semibold">Status Akreditasi</p>
                                    <p className="text-base font-extrabold text-white">Terakreditasi A (Unggul)</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <span className="text-xs font-bold text-primary-600 tracking-widest uppercase font-mono block mb-2">Profil Sekolah</span>
                            <h2
                                className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900 mb-6 leading-tight"
                                style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                            >
                                {kontenProfil?.headline || 'Membangun Masa Depan Melalui Pendidikan Vokasi Terpadu'}
                            </h2>
                            <div
                                className="prose text-neutral-600 leading-relaxed text-sm sm:text-base space-y-4 font-normal"
                                dangerouslySetInnerHTML={{
                                    __html:
                                        kontenProfil?.konten ||
                                        '<p>SMK Muhammadiyah Bligo didirikan sebagai wujud komitmen Persyarikatan Muhammadiyah dalam memajukan kecerdasan bangsa dan mencetak tenaga kerja trampil yang religius di Kabupaten Pekalongan dan sekitarnya.</p><p>Dengan dukungan sarana laboratorium modern, tenaga pendidik bersertifikasi profesional, serta kemitraan erat dengan puluhan industri terkemuka, kami memastikan setiap siswa memperoleh bekal teori dan praktik yang seimbang.</p>',
                                }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. VISI & MISI SEKOLAH */}
            <section className="py-20 lg:py-28 bg-neutral-50 relative border-y border-neutral-200/80">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-xs font-bold text-primary-600 tracking-widest uppercase font-mono block mb-2">Arah & Tujuan</span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                            Visi & Misi Sekolah
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Visi with Apple-style Scrollytelling Reveal */}
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-10 shadow-sm relative overflow-hidden flex flex-col justify-between">
                            <div className="absolute top-0 left-0 w-2.5 h-full bg-primary-600" />
                            <div>
                                <span className="inline-block px-3.5 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-wider mb-6">
                                    Visi Utama
                                </span>
                                <div className="mb-6">
                                    <TextRevealScroll
                                        text="Mewujudkan Generasi Unggul, Mandiri, dan Berakhlak Karimah Berwawasan Global."
                                        highlightWords={['Unggul', 'Berakhlak', 'Global']}
                                        className="text-2xl sm:text-3xl font-serif text-neutral-900 leading-snug"
                                    />
                                </div>
                                <p className="text-neutral-500 text-sm sm:text-base leading-relaxed pt-4 border-t border-neutral-100">
                                    Fokus pada pembentukan manusia yang seimbang antara kecerdasan intelektual, keterampilan kerja (psikomotorik), dan keluhuran pekerti berlandaskan nilai-nilai Al-Islam dan Kemuhammadiyahan.
                                </p>
                            </div>
                        </div>

                        {/* Misi */}
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-10 shadow-sm relative overflow-hidden flex flex-col justify-between">
                            <div className="absolute top-0 left-0 w-2.5 h-full bg-gold-500" />
                            <div>
                                <span className="inline-block px-3.5 py-1 rounded-full bg-gold-50 text-gold-700 text-xs font-bold uppercase tracking-wider mb-6">
                                    Misi Strategis
                                </span>
                                <ul className="space-y-4 text-neutral-700 text-sm sm:text-base">
                                    <li className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/60 border border-neutral-100">
                                        <Check className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                                        <span>Menyelenggarakan proses pembelajaran vokasi berstandar industri dengan teknologi terkini.</span>
                                    </li>
                                    <li className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/60 border border-neutral-100">
                                        <Check className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                                        <span>Mengintegrasikan pembinaan karakter Islami dan etos kerja profesional dalam seluruh aktivitas sekolah.</span>
                                    </li>
                                    <li className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/60 border border-neutral-100">
                                        <Check className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                                        <span>Memperluas jejaring kemitraan Teaching Factory dan BKK untuk penyerapan kerja lulusan 100%.</span>
                                    </li>
                                    <li className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/60 border border-neutral-100">
                                        <Check className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                                        <span>Menanamkan nilai-nilai keislaman dan etika kerja luhur dalam keseharian warga sekolah.</span>
                                    </li>
                                    <li className="flex items-start gap-3 p-3 rounded-xl bg-neutral-50/60 border border-neutral-100">
                                        <Check className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                                        <span>Menumbuhkan jiwa kewirausahaan siswa melalui unit produksi dan teaching factory.</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. NILAI-NILAI SEKOLAH */}
            <section className="py-20 lg:py-28 bg-white relative">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-xs font-bold text-primary-600 tracking-widest uppercase font-mono block mb-2">Budaya Sekolah</span>
                        <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                            Nilai Inti yang Kami Junjung
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {nilaiUtama.map((item, idx) => {
                            const IconC = item.icon;
                            return (
                                <div key={idx} className="bg-neutral-50 hover:bg-white rounded-2xl border border-neutral-200/80 hover:border-primary-300 p-6 shadow-xs hover:shadow-lg transition-all duration-300">
                                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                                        <IconC className="w-6 h-6" />
                                    </div>
                                    <h3 className="font-bold text-lg text-neutral-900 mb-2">{item.title}</h3>
                                    <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">{item.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
