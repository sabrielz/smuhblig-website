import { Head, Link, usePage } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, ChevronRight, Sparkles, GraduationCap, Award, Compass, CheckCircle2 } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { JurusanCard } from '@/Components/UI/JurusanCard';
import { fadeInUp, staggerContainer, fadeIn } from '@/lib/motion';
import type { SharedProps, Jurusan } from '@/types';

interface Props {
    jurusan: Jurusan[];
    seo: {
        title: string;
        description: string;
    };
}

// Geometric Pattern SVG (Islamic-inspired)
const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-jurusan" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-jurusan)" />
    </svg>
);

export default function JurusanIndex({ jurusan, seo }: Props) {
    const { t } = useTranslation();
    const { pengaturan } = usePage<SharedProps>().props;

    return (
        <PublicLayout>
            <Head>
                <title>{seo?.title || 'Program Keahlian — SMK Muhammadiyah Bligo'}</title>
                <meta name="description" content={seo?.description || 'Jelajahi 5 program keahlian unggulan di SMK Muhammadiyah Bligo'} />
            </Head>

            {/* Hero Header Section */}
            <section className="relative min-h-[48vh] flex items-center bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 text-white overflow-hidden py-24 lg:py-28">
                <GeometricPattern />

                {/* Decorative glows */}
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
                            <span className="text-gold-300 font-medium">Program Keahlian</span>
                        </motion.nav>

                        {/* Eyebrow */}
                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>Pendidikan Vokasi Unggul</span>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            5 Konsentrasi Keahlian Berstandar Industri
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Mempersiapkan lulusan yang kompeten, adaptif terhadap kemajuan teknologi, dan siap diserap oleh dunia usaha & industri internasional maupun berwirausaha mandiri.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* List & Cards Section */}
            <section className="py-20 lg:py-28 bg-neutral-50 relative">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    
                    {/* Value Props Bar */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 -mt-32 relative z-20">
                        <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
                                <Award className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-neutral-900 text-base">Kurikulum Industri Terpadu</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">Disusun langsung bersama praktisi DUDI dan asosiasi profesi resmi.</p>
                        </div>

                        <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center mb-3">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-neutral-900 text-base">Bengkel & Lab Standar Modern</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">Peralatan mutakhir untuk menjamin kesiapan praktik kerja lapangan nyata.</p>
                        </div>

                        <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-md hover:shadow-lg transition-shadow">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <h3 className="font-bold text-neutral-900 text-base">Sertifikasi BNSP & LSP-P1</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">Setiap lulusan dibekali sertifikat keahlian nasional yang diakui industri.</p>
                        </div>
                    </div>

                    {/* Jurusan Cards 3 + 2 layout */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-6 lg:space-y-8"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                            {jurusan.slice(0, 3).map((item) => (
                                <motion.div key={item.kode} variants={fadeInUp}>
                                    <JurusanCard
                                        jurusan={{
                                            kode: item.kode,
                                            slug: item.slug,
                                            nama: item.nama,
                                            tagline: item.tagline ?? '',
                                            color_start: item.color_start ?? '#001f4d',
                                            color_end: item.color_end ?? '#003f87',
                                            icon_name: item.icon_name ?? 'GraduationCap',
                                        }}
                                        className="h-80"
                                    />
                                </motion.div>
                            ))}
                        </div>

                        {jurusan.length > 3 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
                                {jurusan.slice(3, 5).map((item) => (
                                    <motion.div key={item.kode} variants={fadeInUp}>
                                        <JurusanCard
                                            jurusan={{
                                                kode: item.kode,
                                                slug: item.slug,
                                                nama: item.nama,
                                                tagline: item.tagline ?? '',
                                                color_start: item.color_start ?? '#001f4d',
                                                color_end: item.color_end ?? '#003f87',
                                                icon_name: item.icon_name ?? 'GraduationCap',
                                            }}
                                            className="h-80"
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </motion.div>

                    {/* SPMB Bottom Promotion */}
                    <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-primary-900 to-primary-700 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
                        <div className="max-w-2xl text-center md:text-left">
                            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">Penerimaan Peserta Didik Baru</span>
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-white">Tentukan Jurusan Impianmu Sekarang</h3>
                            <p className="text-white/80 text-sm mt-2">Konsultasikan minat dan bakat Anda bersama guru BK dan panitia SPMB kami.</p>
                        </div>
                        <a
                            href={pengaturan?.spmb_url || '/kontak'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3.5 rounded-xl font-bold text-neutral-950 bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 shadow-md transition-all duration-200 transform hover:-translate-y-0.5 shrink-0 text-sm"
                        >
                            Daftar Pilihan Jurusan
                        </a>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
