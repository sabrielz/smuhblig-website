import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Award } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn, springHover } from '@/lib/motion';
import { cn } from '@/lib/utils';
import type { JurusanData } from './JurusanHero';

function EmptyState({ title, className = '' }: { title: string; className?: string }) {
    return (
        <div className={cn("p-8 rounded-xl border-2 border-dashed border-gray-200 text-center flex flex-col items-center justify-center min-h-[150px]", className)}>
            <p className="text-gray-400 font-medium">{title}</p>
        </div>
    );
}

interface JurusanFeaturesProps {
    jurusan: JurusanData;
}

export default function JurusanFeatures({ jurusan }: JurusanFeaturesProps) {
    const { t } = useTranslation();

    return (
        <>
            {/* --- SECTION 3: KOMPETENSI --- */}
            <section className="py-20 bg-neutral-50">
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                    <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
                        <span className="text-sm font-semibold tracking-widest text-gold-500 uppercase mb-4 block">
                            {t('jurusan.competencies_badge')}
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-serif font-bold text-primary-900">
                            {t('jurusan.competencies_heading')}
                        </h2>
                    </motion.div>

                    {jurusan.kompetensi?.length > 0 ? (
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                        >
                            {jurusan.kompetensi.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={fadeInUp}
                                    whileHover={springHover}
                                    className="bg-white border border-neutral-200/80 rounded-2xl p-6 shadow-xs hover:shadow-lg transition-shadow duration-300 flex items-start gap-4 relative overflow-hidden group"
                                >
                                    <div
                                        className="w-1.5 h-full absolute left-0 top-0 transition-opacity duration-300 opacity-60 group-hover:opacity-100"
                                        style={{ backgroundColor: jurusan.color_start || '#003f87' }}
                                    />
                                    <span
                                        className="font-mono text-xs font-bold px-2 py-1 rounded-md bg-neutral-100 shrink-0 group-hover:text-white group-hover:bg-primary-900 transition-colors"
                                        style={{ color: jurusan.color_start }}
                                    >
                                        {(idx + 1).toString().padStart(2, '0')}
                                    </span>
                                    <p className="font-semibold text-neutral-800 text-sm sm:text-base leading-relaxed">{item}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <EmptyState title={t('jurusan.competencies_empty')} />
                    )}
                </div>
            </section>

            {/* --- SECTION 4: PROSPEK KARIR --- */}
            <section className="py-24 relative overflow-hidden" style={{ backgroundColor: jurusan.color_start || 'var(--color-primary-900)' }}>
                <div className="absolute inset-0 bg-black/15 pointer-events-none"></div>
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl relative z-10">
                    <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
                        <span className="text-sm font-semibold tracking-widest text-white/60 uppercase mb-4 block">
                            {t('jurusan.careers_badge')}
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white">
                            {t('jurusan.careers_heading')}
                        </h2>
                    </motion.div>

                    {jurusan.prospek_karir?.length > 0 ? (
                        <motion.div
                            variants={staggerContainer}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
                        >
                            {jurusan.prospek_karir.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={scaleIn}
                                    whileHover={{ y: -4, scale: 1.02 }}
                                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                                    className="bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-2xl px-6 py-5 border border-white/15 shadow-sm transition-all duration-300 flex items-center gap-4"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-gold-500/25 text-gold-300 flex items-center justify-center shrink-0 border border-gold-400/30">
                                        <Briefcase className="w-5 h-5" />
                                    </div>
                                    <p className="font-semibold text-white text-sm sm:text-base leading-snug">{item}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <EmptyState title={t('jurusan.careers_empty')} className="border-white/20 text-white/50" />
                    )}
                </div>
            </section>

            {/* --- SECTION 5: FASILITAS --- */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
                    <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-12">
                        <span className="text-sm font-semibold tracking-widest text-gold-500 uppercase mb-4 block">
                            {t('jurusan.facilities_badge')}
                        </span>
                        <h2 className="text-3xl lg:text-4xl font-serif font-bold text-primary-900">
                            {t('jurusan.facilities_heading')}
                        </h2>
                    </motion.div>

                    {jurusan.fasilitas?.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                            {jurusan.fasilitas.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ y: -2 }}
                                    className="flex items-start gap-4 p-5 rounded-2xl bg-neutral-50/80 border border-neutral-200/60 hover:border-neutral-300 hover:bg-white hover:shadow-md transition-all duration-200"
                                >
                                    <div className="shrink-0 mt-0.5 p-1.5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
                                        <CheckCircle2 className="w-4 h-4" />
                                    </div>
                                    <p className="text-neutral-800 font-medium leading-relaxed text-sm sm:text-base">{item}</p>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <EmptyState title={t('jurusan.facilities_empty')} />
                    )}
                </div>
            </section>
        </>
    );
}
