import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Clock, Send, ChevronRight, Sparkles, MessageSquare, ExternalLink, PhoneCall } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { InfoDanPeta } from '@/Components/Public/Kontak/InfoDanPeta';
import { FormKontak } from '@/Components/Public/Kontak/FormKontak';
import { FaqSingkatSection, FaqKontakItem } from '@/Components/Public/Kontak/FaqSingkatSection';
import { staggerContainer, fadeInUp } from '@/lib/motion';
import type { Pengaturan, Tautan } from '@/types';

interface KontakProps {
    pengaturan: Pengaturan;
    tautan: Tautan[];
    kontenInfo?: Record<string, string>;
    faqUmum?: FaqKontakItem[];
}

const GeometricPattern = () => (
    <svg
        className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <defs>
            <pattern id="geo-pattern-kontak" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <polygon points="40,4 76,22 76,58 40,76 4,58 4,22" fill="none" stroke="white" strokeWidth="1" />
                <polygon points="40,16 64,28 64,52 40,64 16,52 16,28" fill="none" stroke="white" strokeWidth="0.5" />
                <line x1="40" y1="4" x2="40" y2="76" stroke="white" strokeWidth="0.3" />
                <line x1="4" y1="40" x2="76" y2="40" stroke="white" strokeWidth="0.3" />
            </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#geo-pattern-kontak)" />
    </svg>
);

export default function Kontak({ pengaturan, tautan, kontenInfo, faqUmum }: KontakProps) {
    const { t } = useTranslation();

    return (
        <PublicLayout>
            <Head>
                <title>Kontak & Lokasi — SMK Muhammadiyah Bligo</title>
                <meta name="description" content="Hubungi kami untuk informasi pendaftaran, kerjasama industri, atau layanan administrasi sekolah." />
            </Head>

            {/* Page Hero Header */}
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
                            <span className="text-gold-300 font-medium">Hubungi Kami</span>
                        </motion.nav>

                        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-4">
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Pusat Layanan Informasi Terpadu</span>
                        </motion.div>

                        <motion.h1
                            variants={fadeInUp}
                            className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6 tracking-tight"
                            style={{ fontFamily: 'Playfair Display, Georgia, serif' }}
                        >
                            Terhubung Langsung dengan Sekolah Kami
                        </motion.h1>

                        <motion.p
                            variants={fadeInUp}
                            className="text-base sm:text-lg text-white/80 leading-relaxed font-normal"
                        >
                            Kami siap membantu memberikan penjelasan seputar pendaftaran siswa baru, program keahlian, kemitraan magang kerja, atau keperluan silaturahmi pendidikan.
                        </motion.p>
                    </motion.div>
                </div>
            </section>

            {/* Quick Contact Info Cards */}
            <section className="py-12 bg-white relative z-20 -mt-16">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-md hover:shadow-lg transition-all">
                            <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center mb-4">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-bold text-neutral-900">Alamat Kampus</h3>
                            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                                {pengaturan?.site_address || 'Jl. Raya Bligo No. 1, Buaran, Kab. Pekalongan, Jawa Tengah 51171'}
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-md hover:shadow-lg transition-all">
                            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                                <Phone className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-bold text-neutral-900">Telepon / WhatsApp</h3>
                            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                                {pengaturan?.site_phone || '(0285) 4416123'}
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-md hover:shadow-lg transition-all">
                            <div className="w-12 h-12 rounded-xl bg-gold-50 text-gold-600 flex items-center justify-center mb-4">
                                <Mail className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-bold text-neutral-900">Email Resmi</h3>
                            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                                {pengaturan?.site_email || 'info@smkmuhbligo.sch.id'}
                            </p>
                        </div>

                        <div className="bg-white rounded-2xl border border-neutral-200/90 p-6 shadow-md hover:shadow-lg transition-all">
                            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-4">
                                <Clock className="w-6 h-6" />
                            </div>
                            <h3 className="text-sm font-bold text-neutral-900">Jam Layanan Kantor</h3>
                            <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                                Senin – Jumat: 07.00 – 15.30 WIB<br />Sabtu: 07.00 – 12.00 WIB
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Form & Map Section */}
            <section className="py-16 lg:py-24 bg-neutral-50">
                <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Form Kontak */}
                        <div className="lg:col-span-7 bg-white rounded-3xl border border-neutral-200/90 p-8 sm:p-10 shadow-sm">
                            <div className="mb-8">
                                <span className="text-xs font-bold uppercase tracking-wider text-primary-600 font-mono">Kirim Pesan</span>
                                <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-1">
                                    Sampaikan Pertanyaan atau Aspirasi
                                </h2>
                                <p className="text-xs sm:text-sm text-neutral-500 mt-2">
                                    Tim administrasi kami akan menanggapi pesan Anda secepat mungkin pada jam kerja aktif.
                                </p>
                            </div>
                            <FormKontak />
                        </div>

                        {/* Peta Lokasi */}
                        <div className="lg:col-span-5 space-y-6">
                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 shadow-sm overflow-hidden">
                                <div className="mb-4">
                                    <h3 className="font-bold text-base text-neutral-900">Peta Navigasi Kampus</h3>
                                    <p className="text-xs text-neutral-500">Kunjungi langsung sekolah kami dengan rute tercepat.</p>
                                </div>
                                <div className="aspect-4/3 w-full rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200">
                                    <iframe
                                        title="Peta Lokasi SMK Muhammadiyah Bligo"
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.0381691230113!2d109.664426!3d-6.942767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7024225b271d5b%3A0xc32c914bfba3cbdf!2sSMK%20Muhammadiyah%20Bligo!5e0!3m2!1sid!2sid!4v1620000000000!5m2!1sid!2sid"
                                        className="w-full h-full border-0"
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </div>

                            {/* Tips sebelum mengirim pesan */}
                            <div className="bg-white rounded-3xl border border-neutral-200/90 p-6 shadow-sm">
                                <h3 className="font-bold text-base text-neutral-900 mb-4">Sebelum Mengirim Pesan</h3>
                                <ul className="space-y-3">
                                    {[
                                        { icon: MessageSquare, text: 'Pesan dibalas dalam 1×24 jam kerja.' },
                                        { icon: Mail, text: 'Pastikan alamat email Anda aktif untuk menerima balasan.' },
                                        { icon: PhoneCall, text: 'Untuk urusan mendesak, hubungi langsung via telepon.' },
                                    ].map(({ icon: Icon, text }) => (
                                        <li key={text} className="flex items-start gap-3 text-sm text-neutral-600">
                                            <span className="w-8 h-8 rounded-lg bg-primary-50 flex items-center justify-center shrink-0 text-primary-600">
                                                <Icon size={16} strokeWidth={1.5} />
                                            </span>
                                            <span className="pt-1.5 leading-snug">{text}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Ringkas Section */}
            {faqUmum && faqUmum.length > 0 && (
                <section className="py-16 lg:py-20 bg-white border-t border-neutral-200/80">
                    <div className="max-w-4xl mx-auto px-6 sm:px-8">
                        <FaqSingkatSection faqs={faqUmum} />
                    </div>
                </section>
            )}
        </PublicLayout>
    );
}
