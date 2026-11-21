import React from 'react';
import { Head, usePage } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { AnnouncementBanner, UrgentAnnouncement } from '@/Components/UI/AnnouncementBanner';
import { HeroSection } from '@/Components/Public/Beranda/HeroSection';
import { StatistikSection, StatItemData } from '@/Components/Public/Beranda/StatistikSection';
import { JurusanSection, JurusanItem } from '@/Components/Public/Beranda/JurusanSection';
import { PrestasiSection, PrestasiItem } from '@/Components/Public/Beranda/PrestasiSection';
import { BeritaSection, ArticleItem } from '@/Components/Public/Beranda/BeritaSection';
import { TestimoniSection } from '@/Components/Public/Beranda/TestimoniSection';
import { MitraSection } from '@/Components/Public/Beranda/MitraSection';
import { CtaSection } from '@/Components/Public/Beranda/CtaSection';
import type { TestimoniItem } from '@/Components/UI/TestimoniCarousel';
import type { MitraItem } from '@/Components/UI/MitraStrip';
import type { SharedProps } from '@/types';

function SectionDivider() {
    return (
        <div className="relative flex items-center justify-center py-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-x-0 top-1/2 border-t border-gold-500/25" />
            <div className="relative z-10 bg-white px-4 py-1 rounded-full shadow-2xs border border-gold-500/15">
                <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-gold-500"
                >
                    <polygon
                        points="8,1 10,6 15,8 10,10 8,15 6,10 1,8 6,6"
                        fill="currentColor"
                    />
                </svg>
            </div>
        </div>
    );
}

export interface BerandaProps {
    jurusan?: JurusanItem[];
    prestasiTerbaru?: PrestasiItem[];
    beritaTerbaru?: ArticleItem[];
    testimoni?: TestimoniItem[];
    mitraIndustri?: MitraItem[];
    statistik?: StatItemData[];
    kontenHero?: Record<string, string>;
    kontenStatistik?: Record<string, string>;
    kontenJurusan?: Record<string, string>;
    kontenBerita?: Record<string, string>;
    kontenCtaAkhir?: Record<string, string>;
    pengumumanUrgent?: UrgentAnnouncement | null;
}

export default function Beranda({
    jurusan = [],
    prestasiTerbaru = [],
    beritaTerbaru = [],
    testimoni = [],
    mitraIndustri = [],
    statistik = [],
    kontenHero = {},
    kontenJurusan = {},
    kontenBerita = {},
    kontenCtaAkhir = {},
    pengumumanUrgent = null,
}: BerandaProps) {
    const { pengaturan } = usePage<SharedProps>().props;

    return (
        <PublicLayout>
            <Head>
                <title>Beranda — SMK Muhammadiyah Bligo</title>
                <link rel="preload" as="image" href="/smuhblig/smk.jpg" fetchPriority="high" />
            </Head>

            <AnnouncementBanner announcement={pengumumanUrgent} />

            {/* SECTION 1 — HERO MASTERPIECE */}
            <HeroSection kontenHero={kontenHero} spmbUrl={pengaturan?.spmb_url} />

            {/* SECTION 2 — STATISTIK INDIKATOR */}
            <StatistikSection statistik={statistik} />

            {/* SECTION 3 — 5 JURUSAN UNGGULAN */}
            <JurusanSection jurusan={jurusan} kontenJurusan={kontenJurusan} />

            {/* SECTION 4 — PRESTASI SISWA */}
            {prestasiTerbaru.length > 0 && (
                <>
                    <SectionDivider />
                    <PrestasiSection prestasiTerbaru={prestasiTerbaru} />
                </>
            )}

            <SectionDivider />

            {/* SECTION 5 — BERITA & INFORMASI TERBARU */}
            <BeritaSection beritaTerbaru={beritaTerbaru} kontenBerita={kontenBerita} />

            {/* SECTION 6 — TESTIMONI ALUMNI & DUDI */}
            {testimoni.length > 0 && (
                <>
                    <SectionDivider />
                    <TestimoniSection testimoni={testimoni} />
                </>
            )}

            {/* SECTION 7 — MITRA INDUSTRI STRIP */}
            {mitraIndustri.length > 0 && (
                <div className="cv-auto">
                    <MitraSection mitraIndustri={mitraIndustri} />
                </div>
            )}

            {/* SECTION 8 — CALL TO ACTION AKHIR */}
            <div className="cv-auto">
                <CtaSection kontenCtaAkhir={kontenCtaAkhir} spmbUrl={pengaturan?.spmb_url} />
            </div>
        </PublicLayout>
    );
}
