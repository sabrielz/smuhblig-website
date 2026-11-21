import React, { useRef, useState, useCallback } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    FileCheck,
    Images,
    Users,
    GraduationCap,
    Plus,
    Clock,
    Bell,
    Mail,
    TrendingUp,
    Sparkles,
    Eye,
    ArrowUpRight,
    ArrowRight,
    Edit3,
    FileText,
    CheckCircle2,
    ChevronRight,
    Layers,
    BarChart3,
    Radio
} from 'lucide-react';
import { MiniBarChart, type MiniBarChartData } from '@/Components/Admin/MiniBarChart';
import { fadeInUp, springHover, springTap } from '@/lib/motion';
import type { SharedProps } from '@/types';

interface AuthorArticleItem {
    id: number;
    title: string;
    status: string;
    created_at: string;
}

interface PendingArticleItem {
    id: number;
    title: string;
    author: string;
    created_at: string;
}

interface PopularContentItem {
    id: number;
    title: string;
    view_count: number;
    slug: string;
}

interface AiJobItem {
    id: number;
    job_type: string;
    status: string;
    created_at: string;
}

interface DashboardProps {
    role: 'author' | 'editor' | 'admin';
    authorStats?: {
        draft: number;
        pending: number;
        published: number;
        archived: number;
    } | null;
    authorArticles?: AuthorArticleItem[] | null;
    editorStats?: {
        pending_review: number;
        pengumuman_aktif: number;
        pesan_baru: number;
    } | null;
    pendingArticles?: PendingArticleItem[] | null;
    adminStats?: {
        total_artikel: number;
        total_galeri: number;
        total_pengguna: number;
        total_jurusan: number;
    } | null;
    kunjungan30Hari?: MiniBarChartData[] | null;
    kontenTerpopuler?: PopularContentItem[] | null;
    aiJobsTerbaru?: AiJobItem[] | null;
}

/**
 * MetricCard with Cursor Spotlight Tracking & Spring Motion
 */
function MetricCard({
    title,
    count,
    subtitle,
    href,
    linkText,
    icon: Icon,
    iconColor,
    badgeText,
}: {
    title: string;
    count: string | number;
    subtitle: string;
    href: string;
    linkText: string;
    icon: React.ElementType;
    iconColor: string;
    badgeText: string;
}) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [mousePosition, setMousePosition] = useState<{ x: number; y: number } | null>(null);
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        setMousePosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    }, []);

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setMousePosition(null);
            }}
            whileHover={springHover}
            whileTap={springTap}
            className="group relative bg-white rounded-3xl border border-neutral-200/90 p-6 shadow-xs hover:shadow-xl transition-shadow duration-300 overflow-hidden"
        >
            {/* Dynamic Spotlight Radial Tracking */}
            {isHovered && mousePosition && (
                <div
                    className="pointer-events-none absolute -inset-px rounded-3xl transition-opacity duration-300 z-1"
                    style={{
                        background: `radial-gradient(280px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 63, 135, 0.08), transparent 75%)`,
                    }}
                />
            )}

            <div className="relative z-10 flex items-start justify-between">
                <div>
                    <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{title}</span>
                    <h3 className="text-3xl font-extrabold text-neutral-900 mt-2 tracking-tight">
                        {typeof count === 'number' ? count.toLocaleString() : count}
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1.5 flex items-center gap-1">
                        {subtitle}
                    </p>
                </div>
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-xs ${iconColor}`}>
                    <Icon className="h-6 w-6 stroke-[1.8]" />
                </div>
            </div>

            <div className="relative z-10 mt-5 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs">
                <Link href={href} className="font-semibold text-primary-600 hover:text-primary-800 inline-flex items-center gap-1">
                    {linkText}
                    <ChevronRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[11px] text-neutral-400 font-medium">{badgeText}</span>
            </div>
        </motion.div>
    );
}

export default function Dashboard({
    role,
    authorStats,
    authorArticles,
    editorStats,
    pendingArticles,
    adminStats,
    kunjungan30Hari,
    kontenTerpopuler,
    aiJobsTerbaru,
}: DashboardProps) {
    const { auth } = usePage<SharedProps>().props;
    const userName = auth?.user?.name || 'Pengguna';

    // Status mapping helpers
    const getArticleStatusConfig = (status: string) => {
        switch (status) {
            case 'published':
                return {
                    label: 'Terbit',
                    icon: CheckCircle2,
                    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/60',
                    dotClass: 'bg-emerald-500',
                };
            case 'pending_review':
                return {
                    label: 'Menunggu Review',
                    icon: Clock,
                    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200/60',
                    dotClass: 'bg-amber-500',
                };
            case 'draft':
                return {
                    label: 'Draft',
                    icon: Edit3,
                    badgeClass: 'bg-neutral-100 text-neutral-600 border-neutral-200/80',
                    dotClass: 'bg-neutral-400',
                };
            case 'archived':
                return {
                    label: 'Arsip',
                    icon: Layers,
                    badgeClass: 'bg-neutral-100 text-neutral-500 border-neutral-200/60',
                    dotClass: 'bg-neutral-400',
                };
            default:
                return {
                    label: status,
                    icon: FileText,
                    badgeClass: 'bg-neutral-100 text-neutral-600 border-neutral-200',
                    dotClass: 'bg-neutral-400',
                };
        }
    };

    const getAiJobConfig = (status: string) => {
        switch (status) {
            case 'done':
                return { label: 'Selesai', classNames: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
            case 'processing':
                return { label: 'Memproses', classNames: 'bg-blue-50 text-blue-700 border-blue-200 animate-pulse' };
            case 'failed':
                return { label: 'Gagal', classNames: 'bg-rose-50 text-rose-700 border-rose-200' };
            case 'pending':
                return { label: 'Antrean', classNames: 'bg-amber-50 text-amber-700 border-amber-200' };
            default:
                return { label: status, classNames: 'bg-neutral-100 text-neutral-600 border-neutral-200' };
        }
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 11) return 'Selamat Pagi';
        if (hour < 15) return 'Selamat Siang';
        if (hour < 18) return 'Selamat Sore';
        return 'Selamat Malam';
    };

    const totalVisits30Days = kunjungan30Hari
        ? kunjungan30Hari.reduce((acc, curr) => acc + curr.value, 0)
        : 0;
    const peakDay = kunjungan30Hari && kunjungan30Hari.length > 0
        ? [...kunjungan30Hari].sort((a, b) => b.value - a.value)[0]
        : null;

    return (
        <AdminLayout title="Dashboard">
            <Head title="Dashboard" />

            <div className="space-y-8 pb-10">
                {/* 1. HERO GREETING & QUICK LAUNCH BANNER */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    animate="visible"
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-950 via-primary-900 to-primary-800 p-6 sm:p-8 text-white shadow-xl border border-primary-700/50"
                >
                    <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-primary-600/30 blur-3xl pointer-events-none" />
                    <div className="absolute right-10 bottom-0 w-64 h-64 rounded-full bg-gold-500/15 blur-2xl pointer-events-none" />
                    <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] opacity-10 pointer-events-none" />

                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-gold-300 mb-3.5">
                                <span className="w-2 h-2 rounded-full bg-gold-400 animate-ping inline-block" />
                                <span className="uppercase tracking-wider font-semibold text-[11px]">Portal CMS Resmi</span>
                                <span className="text-white/40">•</span>
                                <span className="capitalize">{role === 'admin' ? 'Administrator' : role === 'editor' ? 'Redaktur / Editor' : 'Penulis Konten'}</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                                {getGreeting()}, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400">{userName}</span>
                            </h1>
                            <p className="mt-2 text-sm sm:text-base text-primary-100/90 leading-relaxed font-normal">
                                Selamat datang di Pusat Kendali Informasi SMK Muhammadiyah Bligo. Kelola publikasi artikel, pengumuman sekolah, dan pantau respons publik secara real-time.
                            </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 shrink-0">
                            <Link
                                href="/admin/artikel/create"
                                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-neutral-950 font-bold text-xs sm:text-sm shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
                            >
                                <Plus className="w-4 h-4 stroke-[2.5]" />
                                Tulis Artikel Baru
                            </Link>

                            {role === 'admin' && (
                                <Link
                                    href="/admin/pengumuman/create"
                                    className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-sm font-semibold text-xs sm:text-sm transition-all duration-200"
                                >
                                    <Bell className="w-4 h-4" />
                                    Buat Pengumuman
                                </Link>
                            )}

                            <a
                                href="/"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-primary-950/50 hover:bg-primary-950/70 text-primary-200 hover:text-white border border-white/10 text-xs sm:text-sm font-medium transition-colors"
                                title="Lihat Website Publik"
                            >
                                <ArrowUpRight className="w-4 h-4" />
                                <span className="hidden sm:inline">Lihat Web</span>
                            </a>
                        </div>
                    </div>
                </motion.div>

                {/* 2. ADMIN STATS METRICS & KPI CARDS WITH SPOTLIGHT & SPRING */}
                {role === 'admin' && adminStats && (
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5 text-primary-600" />
                                    Ringkasan Eksekutif & Repositori
                                </h2>
                                <p className="text-xs text-neutral-500 mt-0.5">Statistik keseluruhan data master dan publikasi yang tersimpan</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            <MetricCard
                                title="Total Artikel"
                                count={adminStats.total_artikel}
                                subtitle="Artikel & Berita terdata"
                                href="/admin/artikel"
                                linkText="Kelola Artikel"
                                icon={FileCheck}
                                iconColor="bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white"
                                badgeText="Semua status"
                            />
                            <MetricCard
                                title="Total Galeri"
                                count={adminStats.total_galeri}
                                subtitle="Album foto kegiatan"
                                href="/admin/galeri"
                                linkText="Kelola Galeri"
                                icon={Images}
                                iconColor="bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
                                badgeText="Dokumentasi"
                            />
                            <MetricCard
                                title="Total Pengguna"
                                count={adminStats.total_pengguna}
                                subtitle="Staf, guru & redaktur"
                                href="/admin/pengguna"
                                linkText="Manajemen Akun"
                                icon={Users}
                                iconColor="bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white"
                                badgeText="Hak Akses"
                            />
                            <MetricCard
                                title="Program Keahlian"
                                count={`${adminStats.total_jurusan} Jurusan`}
                                subtitle="Konsentrasi aktif"
                                href="/admin/jurusan"
                                linkText="Lihat Jurusan"
                                icon={GraduationCap}
                                iconColor="bg-amber-50 text-amber-600 group-hover:bg-amber-600 group-hover:text-white"
                                badgeText="Vokasi Unggulan"
                            />
                        </div>

                        {/* Analytic Section: Grafik Kunjungan 30 Hari */}
                        <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 sm:p-7 shadow-xs hover:shadow-md transition-shadow">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-neutral-100 gap-4">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <div className="p-2 rounded-xl bg-primary-50 text-primary-600">
                                            <TrendingUp className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="text-base font-bold text-neutral-900">Statistik Kunjungan Pengunjung (30 Hari)</h3>
                                            <p className="text-xs text-neutral-500">Analitik trafik pembaca organik pada artikel, berita, dan halaman sekolah</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4 bg-neutral-50 px-4 py-2.5 rounded-2xl border border-neutral-200/70">
                                    <div>
                                        <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block">Total 30 Hari</span>
                                        <span className="text-sm font-bold text-neutral-900">{totalVisits30Days.toLocaleString()} Kunjungan</span>
                                    </div>
                                    <div className="w-px h-7 bg-neutral-200" />
                                    <div>
                                        <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block">Puncak Tertinggi</span>
                                        <span className="text-sm font-bold text-primary-600">{peakDay?.value.toLocaleString() ?? 0} ({peakDay?.label ?? '-'})</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6">
                                <MiniBarChart data={kunjungan30Hari ?? []} height={200} barColor="#003f87" />
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 3. EDITOR & REDAKSI HIGHLIGHTS */}
                {(role === 'editor' || role === 'admin') && editorStats && (
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-amber-500" />
                                    Pusat Moderasi & Interaksi
                                </h2>
                                <p className="text-xs text-neutral-500 mt-0.5">Tinjau kiriman konten dan tanggapan pengunjung yang memerlukan tindakan</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                            <div className="bg-white rounded-3xl border border-amber-200/80 p-6 shadow-xs relative overflow-hidden">
                                <div className="absolute right-0 top-0 w-24 h-24 bg-amber-50 rounded-bl-full pointer-events-none" />
                                <div className="relative z-10 flex items-start justify-between">
                                    <div>
                                        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Menunggu Review</p>
                                        <p className="text-3xl font-extrabold text-amber-600 mt-2">{editorStats.pending_review}</p>
                                        <p className="text-xs text-neutral-500 mt-1">Artikel perlu kurasi redaktur</p>
                                    </div>
                                    <div className="h-12 w-12 rounded-2xl bg-amber-100/70 text-amber-700 flex items-center justify-center shrink-0">
                                        <Clock className="h-6 w-6 stroke-[2]" />
                                    </div>
                                </div>
                                <div className="mt-4 pt-3 border-t border-neutral-100">
                                    <Link
                                        href="/admin/artikel?status=pending_review"
                                        className="text-xs font-bold text-amber-700 hover:text-amber-800 inline-flex items-center gap-1"
                                    >
                                        Buka Antrean Review
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 shadow-xs relative overflow-hidden">
                                <div className="relative z-10 flex items-start justify-between">
                                    <div>
                                        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Pengumuman Aktif</p>
                                        <p className="text-3xl font-extrabold text-neutral-900 mt-2">{editorStats.pengumuman_aktif}</p>
                                        <p className="text-xs text-neutral-500 mt-1">Disiarkan di beranda publik</p>
                                    </div>
                                    <div className="h-12 w-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                                        <Bell className="h-6 w-6 stroke-[2]" />
                                    </div>
                                </div>
                                <div className="mt-4 pt-3 border-t border-neutral-100">
                                    <Link
                                        href="/admin/pengumuman"
                                        className="text-xs font-bold text-primary-600 hover:text-primary-800 inline-flex items-center gap-1"
                                    >
                                        Kelola Pengumuman
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>

                            <div className="bg-white rounded-3xl border border-emerald-200/80 p-6 shadow-xs relative overflow-hidden">
                                <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-50 rounded-bl-full pointer-events-none" />
                                <div className="relative z-10 flex items-start justify-between">
                                    <div>
                                        <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">Pesan Kontak Baru</p>
                                        <p className="text-3xl font-extrabold text-emerald-600 mt-2">{editorStats.pesan_baru}</p>
                                        <p className="text-xs text-neutral-500 mt-1">Pesan dari formulir hubungi kami</p>
                                    </div>
                                    <div className="h-12 w-12 rounded-2xl bg-emerald-100/70 text-emerald-700 flex items-center justify-center shrink-0">
                                        <Mail className="h-6 w-6 stroke-[2]" />
                                    </div>
                                </div>
                                <div className="mt-4 pt-3 border-t border-neutral-100">
                                    <Link
                                        href="/admin/pesan-kontak"
                                        className="text-xs font-bold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
                                    >
                                        Buka Kotak Masuk
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* List: Antrean Review Artikel */}
                        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-xs overflow-hidden">
                            <div className="px-6 py-4.5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                                    <div>
                                        <h3 className="text-sm font-bold text-neutral-900">Antrean Artikel Menunggu Review</h3>
                                        <p className="text-xs text-neutral-500">Artikel yang diajukan penulis dan membutuhkan verifikasi redaksi</p>
                                    </div>
                                </div>
                                <Link
                                    href="/admin/artikel?status=pending_review"
                                    className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1 transition-colors"
                                >
                                    Lihat Semua
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>

                            <div className="divide-y divide-neutral-100">
                                {!pendingArticles || pendingArticles.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
                                            <CheckCircle2 className="w-6 h-6" />
                                        </div>
                                        <p className="text-sm font-semibold text-neutral-800">Semua Bersih & Terkendali!</p>
                                        <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
                                            Tidak ada artikel yang mengantre untuk direview saat ini. Anda dapat menulis artikel baru atau memantau konten lainnya.
                                        </p>
                                    </div>
                                ) : (
                                    pendingArticles.map((art) => (
                                        <div
                                            key={art.id}
                                            className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50/70 transition-colors"
                                        >
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="inline-block w-2 h-2 rounded-full bg-amber-500" />
                                                    <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/50">
                                                        Perlu Ditinjau
                                                    </span>
                                                    <span className="text-xs text-neutral-400">• Diajukan {art.created_at}</span>
                                                </div>
                                                <p className="text-sm font-bold text-neutral-900 truncate hover:text-primary-700 transition-colors">
                                                    {art.title}
                                                </p>
                                                <p className="text-xs text-neutral-500 mt-0.5 flex items-center gap-1">
                                                    <span>Penulis:</span>
                                                    <span className="font-semibold text-neutral-700">{art.author}</span>
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                                                <Link
                                                    href={`/admin/artikel/${art.id}/edit`}
                                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-primary-600 text-white hover:bg-primary-700 shadow-xs transition-colors"
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                    Tinjau & Publikasi
                                                </Link>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 4. AUTHOR STATS & MY ARTICLES */}
                {authorStats && (
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="space-y-6"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
                                    <Edit3 className="w-5 h-5 text-primary-600" />
                                    Produktivitas Artikel Anda
                                </h2>
                                <p className="text-xs text-neutral-500 mt-0.5">Pantau status publikasi artikel yang Anda tulis secara mandiri</p>
                            </div>
                            <Link
                                href="/admin/artikel/create"
                                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-semibold bg-primary-600 text-white hover:bg-primary-700 shadow-xs transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                Tulis Artikel
                            </Link>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-5 shadow-xs">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-neutral-500">Draft Saya</span>
                                    <div className="w-8 h-8 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-600">
                                        <Edit3 className="w-4 h-4" />
                                    </div>
                                </div>
                                <p className="text-2xl font-extrabold text-neutral-800 mt-2">{authorStats.draft}</p>
                                <p className="text-[11px] text-neutral-400 mt-1">Belum diajukan</p>
                            </div>

                            <div className="bg-white rounded-3xl border border-amber-200/80 p-5 shadow-xs">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-neutral-500">Menunggu Review</span>
                                    <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
                                        <Clock className="w-4 h-4" />
                                    </div>
                                </div>
                                <p className="text-2xl font-extrabold text-amber-600 mt-2">{authorStats.pending}</p>
                                <p className="text-[11px] text-amber-600/80 mt-1">Sedang dikurasi</p>
                            </div>

                            <div className="bg-white rounded-3xl border border-emerald-200/80 p-5 shadow-xs">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-neutral-500">Sudah Terbit</span>
                                    <div className="w-8 h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                </div>
                                <p className="text-2xl font-extrabold text-emerald-600 mt-2">{authorStats.published}</p>
                                <p className="text-[11px] text-emerald-600/80 mt-1">Bisa dibaca publik</p>
                            </div>

                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-5 shadow-xs">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-medium text-neutral-500">Arsip</span>
                                    <div className="w-8 h-8 rounded-xl bg-neutral-100 flex items-center justify-center text-neutral-500">
                                        <Layers className="w-4 h-4" />
                                    </div>
                                </div>
                                <p className="text-2xl font-extrabold text-neutral-500 mt-2">{authorStats.archived}</p>
                                <p className="text-[11px] text-neutral-400 mt-1">Non-aktif / simpanan</p>
                            </div>
                        </div>

                        {/* Author Articles Table / Feed */}
                        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-xs overflow-hidden">
                            <div className="px-6 py-4.5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                                <div>
                                    <h3 className="text-sm font-bold text-neutral-900">Artikel Terbaru Karya Anda</h3>
                                    <p className="text-xs text-neutral-500">Perkembangan status 5 tulisan terakhir yang Anda buat</p>
                                </div>
                                <Link
                                    href="/admin/artikel"
                                    className="text-xs font-semibold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1 transition-colors"
                                >
                                    Semua Artikel
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>

                            <div className="divide-y divide-neutral-100">
                                {!authorArticles || authorArticles.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <FileText className="w-10 h-10 text-neutral-300 mx-auto mb-2" />
                                        <p className="text-sm font-medium text-neutral-600">Belum ada artikel yang ditulis.</p>
                                        <p className="text-xs text-neutral-400 mt-1">Mulai tulis karya artikel atau berita pertama Anda sekarang.</p>
                                        <Link
                                            href="/admin/artikel/create"
                                            className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-primary-600 text-white hover:bg-primary-700 shadow-xs"
                                        >
                                            <Plus className="w-3.5 h-3.5" />
                                            Buat Artikel Sekarang
                                        </Link>
                                    </div>
                                ) : (
                                    authorArticles.map((art) => {
                                        const config = getArticleStatusConfig(art.status);

                                        return (
                                            <div
                                                key={art.id}
                                                className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-neutral-50/80 transition-colors"
                                            >
                                                <div className="min-w-0 flex-1">
                                                    <p className="text-sm font-bold text-neutral-900 truncate hover:text-primary-600 transition-colors">
                                                        {art.title}
                                                    </p>
                                                    <p className="text-xs text-neutral-400 mt-1 flex items-center gap-1.5">
                                                        <span>Dibuat: {art.created_at}</span>
                                                    </p>
                                                </div>

                                                <div className="flex items-center gap-3 shrink-0 self-start sm:self-center">
                                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${config.badgeClass}`}>
                                                        <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`} />
                                                        {config.label}
                                                    </span>

                                                    <Link
                                                        href={`/admin/artikel/${art.id}/edit`}
                                                        className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-primary-700 bg-primary-50 hover:bg-primary-100 transition-colors inline-flex items-center gap-1"
                                                    >
                                                        <Edit3 className="w-3 h-3" />
                                                        Edit
                                                    </Link>
                                                </div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 5. ADMIN EXTRA: POPULAR CONTENT & AI AGENT INSIGHTS */}
                {role === 'admin' && (
                    <motion.div
                        variants={fadeInUp}
                        initial="hidden"
                        animate="visible"
                        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                    >
                        {/* 5 Konten Terpopuler */}
                        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-xs overflow-hidden flex flex-col">
                            <div className="px-6 py-4.5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                                <div className="flex items-center gap-2.5">
                                    <div className="p-1.5 rounded-xl bg-primary-50 text-primary-600">
                                        <Eye className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-neutral-900">5 Konten Terpopuler</h3>
                                        <p className="text-xs text-neutral-500">Artikel & berita dengan atensi pembaca terbanyak</p>
                                    </div>
                                </div>
                                <Link
                                    href="/admin/artikel"
                                    className="text-xs font-semibold text-primary-600 hover:text-primary-700"
                                >
                                    Semua Konten
                                </Link>
                            </div>

                            <div className="divide-y divide-neutral-100 flex-1">
                                {!kontenTerpopuler || kontenTerpopuler.length === 0 ? (
                                    <div className="p-8 text-center text-neutral-400 text-xs">
                                        Belum ada riwayat tayangan konten publik tercatat.
                                    </div>
                                ) : (
                                    kontenTerpopuler.map((konten, idx) => (
                                        <div
                                            key={konten.id}
                                            className="px-6 py-4 flex items-center justify-between gap-4 hover:bg-neutral-50/60 transition-colors"
                                        >
                                            <div className="flex items-center gap-3.5 min-w-0">
                                                <span
                                                    className={`w-7 h-7 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 ${
                                                        idx === 0
                                                            ? 'bg-gold-500 text-neutral-950 shadow-xs'
                                                            : idx === 1
                                                            ? 'bg-neutral-200 text-neutral-800'
                                                            : idx === 2
                                                            ? 'bg-amber-100 text-amber-800'
                                                            : 'bg-neutral-100 text-neutral-600'
                                                    }`}
                                                >
                                                    {idx + 1}
                                                </span>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-neutral-900 truncate" title={konten.title}>
                                                        {konten.title}
                                                    </p>
                                                    <span className="text-[11px] text-neutral-400">/{konten.slug}</span>
                                                </div>
                                            </div>

                                            <div className="shrink-0 text-right">
                                                <span className="inline-flex items-center gap-1 text-xs font-bold text-primary-700 bg-primary-50 px-2.5 py-1 rounded-full border border-primary-200/50">
                                                    <Eye className="w-3 h-3" />
                                                    {konten.view_count.toLocaleString()}
                                                </span>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* AI Jobs Terbaru */}
                        <div className="bg-white rounded-3xl border border-neutral-200/90 shadow-xs overflow-hidden flex flex-col">
                            <div className="px-6 py-4.5 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/50">
                                <div className="flex items-center gap-2.5">
                                    <div className="p-1.5 rounded-xl bg-amber-50 text-amber-600">
                                        <Sparkles className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <h3 className="text-sm font-bold text-neutral-900">Aktivitas Asisten AI Terakhir</h3>
                                        <p className="text-xs text-neutral-500">Riwayat tugas otomatisasi generatif, terjemahan & SEO</p>
                                    </div>
                                </div>
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-full">
                                    <Radio className="w-3 h-3 text-emerald-500 animate-pulse" />
                                    Worker Active
                                </span>
                            </div>

                            <div className="divide-y divide-neutral-100 flex-1">
                                {!aiJobsTerbaru || aiJobsTerbaru.length === 0 ? (
                                    <div className="p-8 text-center text-neutral-400 text-xs">
                                        Belum ada riwayat pengerjaan antrean AI.
                                    </div>
                                ) : (
                                    aiJobsTerbaru.map((job) => {
                                        const config = getAiJobConfig(job.status);
                                        return (
                                            <div
                                                key={job.id}
                                                className="px-6 py-4 flex items-center justify-between gap-3 hover:bg-neutral-50/60 transition-colors"
                                            >
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <p className="text-xs font-bold text-neutral-800 uppercase tracking-wide">
                                                            {job.job_type.replace(/_/g, ' ')}
                                                        </p>
                                                    </div>
                                                    <p className="text-[11px] text-neutral-400 mt-0.5">{job.created_at}</p>
                                                </div>

                                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${config.classNames}`}>
                                                    {config.label}
                                                </span>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </AdminLayout>
    );
}
