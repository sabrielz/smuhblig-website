import type { Variants, TargetAndTransition, Easing, Transition } from 'framer-motion';

/**
 * Standard Framer Motion variants for the entire project.
 * All reveal animations use: whileInView + viewport={{ once: true }}
 */

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

export const staggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

export const slideFromLeft: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

export const slideFromRight: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

/**
 * For hero headline staggered entrance.
 */
export const heroStagger: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.18,
            delayChildren: 0.15,
        },
    },
};

/**
 * Standard card hover animation (legacy fallback).
 */
export const cardHover: TargetAndTransition = {
    y: -6,
    transition: { duration: 0.25, ease: 'easeOut' as Easing },
};

/**
 * Spring-based organic tactile hover physics (Global-Class standard).
 */
export const springHover: TargetAndTransition = {
    y: -6,
    scale: 1.012,
    transition: {
        type: 'spring',
        stiffness: 300,
        damping: 20,
    },
};

/**
 * Spring button press effect for tactile feedback.
 */
export const springTap: TargetAndTransition = {
    scale: 0.98,
    transition: {
        type: 'spring',
        stiffness: 500,
        damping: 15,
    },
};

/** Transisi cepat untuk indikator status UI (ikon/teks validasi), 200ms. */
export const statusPop: Variants = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.2, ease: 'easeOut' },
    },
};
