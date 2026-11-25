import { useState, FormEvent } from 'react';
import { Head, router, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Search, SearchX, ArrowRight, BookOpen, Layers, Bell, Calendar, ChevronRight, Sparkles } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { cn , visitPage } from '@/lib/utils';
import { fadeInUp, staggerContainer } from '@/lib/motion';
import { Pagination } from '@/Components/UI/Pagination';
import type { SharedProps } from '@/types';

interface JurusanResult {
    id: string;
    slug: string;
    kode: string;
    nama: string;
    deskripsi_singkat: string;
    thumbnail: string;
}

interface ArtikelResult {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    published_at: string;
    category: {
        name: string;
    };
    thumbnail: string;
}

interface PengumumanResult {
    id: number;
    slug: string;
    tipe: string;
    judul: string;
    konten: string;
    tanggal_mulai: string | null;
}

interface AgendaResult {
    id: number;
    slug: string;
    tipe: string;
    warna: string;
    judul: string;
    deskripsi: string;
    lokasi: string;
    tanggal_mulai: string | null;
    tanggal_selesai: string | null;
}

interface PaginatedArtikel {
    data: ArtikelResult[];
    current_page: number;
    last_page: number;
    total: number;
    links?: any[];
}

interface PencarianProps extends SharedProps {
    keyword: string;
    type: 'semua' | 'artikel' | 'jurusan' | 'pengumuman' | 'agenda';
    hasil: {
        jurusan: JurusanResult[];
        artikel: PaginatedArtikel | null;
        pengumuman?: PengumumanResult[];
        agenda?: AgendaResult[];
    };
    totalHasil: number;
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-pencarian" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="28" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,12 68,40 40,68 12,40" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-pencarian)" />
    </svg>
);

export default function Pencarian({
    keyword,
    type,
    hasil,
    totalHasil,
}: PencarianProps) {
    const { t } = useTranslation();
    const [searchVal, setSearchVal] = useState(keyword || '');

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        router.get(
            route('pencarian.index'),
            { q: searchVal, type },
            { preserveState: true }
        );
    };

    const handleTypeChange = (newType: string) => {
        router.get(
            route('pencarian.index'),
            { q: searchVal, type: newType },
            { preserveState: true }
        );
    };

    return (
        <PublicLayout>
            <Head>
                <title>{`${keyword ? `Hasil Pencarian: "${keyword}"` : 'Pencarian Informasi'} — SMK Muhammadiyah Bligo`}</title>
            </Head>

            {/* Hero Header with Search Bar */}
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
                            <Link href="/" className="hover:text-white transition-colors">
                                {t('nav.home') || 'Beranda'}
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5" />
                            <span className="text-gold-300 font-medium">Pencarian</span>
                        </motion.nav>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Pencarian Cepat Informasi
                        </motion.h1>

                        {/* Search Bar Form */}
                        <motion.form
                            variants={fadeInUp}
                            onSubmit={handleSearch}
                            className="relative max-w-2xl mt-4"
                        >
                            <input
                                type="text"
                                value={searchVal}
                                onChange={(e) => setSearchVal(e.target.value)}
                                placeholder="Ketik kata kunci artikel, jurusan, atau agenda..."
                                className="w-full pl-12 pr-32 py-4 rounded-2xl bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-neutral-900 placeholder:text-white/60 focus:placeholder:text-neutral-400 border border-white/20 focus:border-gold-400 focus:outline-none focus:ring-4 focus:ring-gold-400/25 transition-all text-sm sm:text-base backdrop-blur-md shadow-lg"
                            />
                            <Search className="w-5 h-5 text-white/70 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-600 text-neutral-950 font-bold text-xs sm:text-sm transition-colors shadow-xs"
                            >
                                Cari
                            </button>
                        </motion.form>
                    </motion.div>
                </div>
            </section>

            {/* Filter Types Pill Bar */}
            <section className="py-6 bg-white border-b border-neutral-200/80 sticky top-16 z-30 shadow-xs">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 custom-scrollbar">
                        {(['semua', 'artikel', 'jurusan', 'pengumuman', 'agenda'] as const).map((tVal) => (
                            <button
                                key={tVal}
                                onClick={() => handleTypeChange(tVal)}
                                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 capitalize ${
                                    type === tVal
                                        ? 'bg-primary-600 text-white shadow-xs'
                                        : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-600'
                                }`}
                            >
                                {tVal}
                            </button>
                        ))}
                    </div>

                    <p className="text-xs text-neutral-500 font-medium hidden sm:block">
                        Ditemukan <strong className="text-neutral-900">{totalHasil}</strong> hasil
                    </p>
                </div>
            </section>

            {/* Results Section */}
            <section className="py-16 lg:py-24 bg-neutral-50/60 min-h-[500px]">
                <div className="max-w-5xl mx-auto px-6 sm:px-8">
                    {totalHasil > 0 ? (
                        <div className="space-y-10">
                            {/* Jurusan Results */}
                            {hasil.jurusan && hasil.jurusan.length > 0 && (
                                <div className="space-y-4">
                                    <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                                        <Layers className="w-4 h-4 text-primary-600" />
                                        Program Keahlian ({hasil.jurusan.length})
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {hasil.jurusan.map((j) => (
                                            <Link
                                                key={j.id}
                                                href={`/jurusan/${j.slug}`}
                                                className="p-5 bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-md hover:border-primary-300 transition-all flex items-start gap-4"
                                            >
                                                <div className="w-10 h-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold text-xs shrink-0">
                                                    {j.kode}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-sm text-neutral-900 hover:text-primary-600 transition-colors">
                                                        {j.nama}
                                                    </h3>
                                                    <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                                                        {j.deskripsi_singkat}
                                                    </p>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Artikel Results */}
                            {hasil.artikel && hasil.artikel.data.length > 0 && (
                                <div className="space-y-4">
                                    <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                                        <BookOpen className="w-4 h-4 text-primary-600" />
                                        Artikel & Berita ({hasil.artikel.total})
                                    </h2>
                                    <div className="space-y-4">
                                        {hasil.artikel.data.map((art) => (
                                            <div
                                                key={art.id}
                                                className="p-5 bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-md hover:border-primary-300 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                                            >
                                                <div>
                                                    <span className="text-[11px] font-bold text-primary-700 bg-primary-50 px-2.5 py-0.5 rounded-full">
                                                        {art.category?.name || 'Berita'}
                                                    </span>
                                                    <h3 className="font-bold text-base text-neutral-900 hover:text-primary-600 transition-colors mt-2">
                                                        <Link href={`/berita/${art.slug}`}>
                                                            {art.title}
                                                        </Link>
                                                    </h3>
                                                    <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                                                        {art.excerpt}
                                                    </p>
                                                </div>
                                                <Link
                                                    href={`/berita/${art.slug}`}
                                                    className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-primary-600 text-neutral-700 hover:text-white text-xs font-semibold shrink-0 transition-colors inline-flex items-center gap-1 self-start sm:self-center"
                                                >
                                                    Baca
                                                    <ArrowRight className="w-3.5 h-3.5" />
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                    {hasil.artikel.last_page > 1 && (
                                        <div className="pt-4 flex justify-center">
                                            <Pagination currentPage={hasil.artikel.current_page} totalPages={hasil.artikel.last_page} onPageChange={visitPage} />
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Pengumuman Results */}
                            {hasil.pengumuman && hasil.pengumuman.length > 0 && (
                                <div className="space-y-4">
                                    <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                                        <Bell className="w-4 h-4 text-primary-600" />
                                        Pengumuman ({hasil.pengumuman.length})
                                    </h2>
                                    <div className="space-y-4">
                                        {hasil.pengumuman.map((peng) => (
                                            <Link
                                                key={peng.id}
                                                href={`/pengumuman/${peng.slug}`}
                                                className="p-5 bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-md hover:border-primary-300 transition-all block"
                                            >
                                                <h3 className="font-bold text-base text-neutral-900 hover:text-primary-600 transition-colors">
                                                    {peng.judul}
                                                </h3>
                                                <p className="text-xs text-neutral-500 mt-1 line-clamp-2">
                                                    {peng.konten.replace(/<[^>]*>?/gm, '')}
                                                </p>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Agenda Results */}
                            {hasil.agenda && hasil.agenda.length > 0 && (
                                <div className="space-y-4">
                                    <h2 className="text-base font-bold text-neutral-900 flex items-center gap-2">
                                        <Calendar className="w-4 h-4 text-primary-600" />
                                        Agenda ({hasil.agenda.length})
                                    </h2>
                                    <div className="space-y-4">
                                        {hasil.agenda.map((ag) => (
                                            <Link
                                                key={ag.id}
                                                href={`/agenda/${ag.slug}`}
                                                className="p-5 bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-md hover:border-primary-300 transition-all block"
                                            >
                                                <h3 className="font-bold text-base text-neutral-900 hover:text-primary-600 transition-colors">
                                                    {ag.judul}
                                                </h3>
                                                {ag.lokasi && (
                                                    <p className="text-xs text-neutral-500 mt-1">
                                                        Lokasi: {ag.lokasi}
                                                    </p>
                                                )}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-16 text-center max-w-xl mx-auto shadow-xs">
                            <SearchX className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
                            <h3 className="font-bold text-lg text-neutral-800">Hasil Tidak Ditemukan</h3>
                            <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                                Tidak ada data yang cocok dengan kata kunci "{keyword}". Coba gunakan kata kunci yang lebih umum.
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
