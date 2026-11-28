/**
 * Geometri & render editor gambar (crop/fit) berbasis canvas.
 * Semua posisi dinyatakan dalam "ruang viewport" (piksel CSS area editor),
 * lalu diskalakan ke resolusi keluaran saat ekspor.
 */

export type FitMode = 'cover' | 'contain';
export type BackgroundKind = 'blur' | 'light' | 'dark' | 'brand';

export interface AspectPreset {
    key: string;
    label: string;
    /** Rasio lebar/tinggi; null = mengikuti rasio asli gambar. */
    ratio: number | null;
    /** Kelas Tailwind untuk pratinjau dengan rasio tetap. */
    className: string;
}

export const ASPECT_PRESETS: AspectPreset[] = [
    { key: '16:9', label: '16:9', ratio: 16 / 9, className: 'aspect-video' },
    { key: '16:10', label: '16:10', ratio: 16 / 10, className: 'aspect-[16/10]' },
    { key: '4:3', label: '4:3', ratio: 4 / 3, className: 'aspect-[4/3]' },
    { key: '3:2', label: '3:2', ratio: 3 / 2, className: 'aspect-[3/2]' },
    { key: '1:1', label: '1:1', ratio: 1, className: 'aspect-square' },
    { key: '4:5', label: '4:5', ratio: 4 / 5, className: 'aspect-[4/5]' },
    { key: '3:4', label: '3:4', ratio: 3 / 4, className: 'aspect-[3/4]' },
    { key: 'asli', label: 'Asli', ratio: null, className: '' },
];

export interface CropState {
    /** Rasio keluaran aktif (lebar/tinggi). */
    aspect: number;
    mode: FitMode;
    background: BackgroundKind;
    /** Zoom relatif terhadap skala dasar (1 = pas cover/contain). */
    zoom: number;
    /** Pergeseran pusat gambar dari pusat viewport, dalam piksel viewport. */
    offsetX: number;
    offsetY: number;
    /** Rotasi dalam kelipatan 90 derajat (0..3). */
    rotation: number;
    flipX: boolean;
}

export interface Size {
    width: number;
    height: number;
}

export const MIN_ZOOM = 1;
export const MAX_ZOOM = 4;

/** Ukuran gambar setelah diputar. */
export function rotatedSize(natural: Size, rotation: number): Size {
    return rotation % 2 === 0 ? natural : { width: natural.height, height: natural.width };
}

/** Skala dasar agar gambar menutupi (cover) atau muat utuh (contain) di viewport. */
export function baseScale(image: Size, viewport: Size, mode: FitMode): number {
    const sx = viewport.width / image.width;
    const sy = viewport.height / image.height;
    return mode === 'cover' ? Math.max(sx, sy) : Math.min(sx, sy);
}

export function clampZoom(zoom: number): number {
    return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
}

/**
 * Batasi pergeseran agar mode cover tidak memperlihatkan area kosong,
 * dan mode contain tidak membuat gambar keluar dari bingkai.
 */
export function clampOffset(state: CropState, natural: Size, viewport: Size): { offsetX: number; offsetY: number } {
    const img = rotatedSize(natural, state.rotation);
    const scale = baseScale(img, viewport, state.mode) * state.zoom;
    const limitX = Math.abs(img.width * scale - viewport.width) / 2;
    const limitY = Math.abs(img.height * scale - viewport.height) / 2;
    return {
        offsetX: Math.min(limitX, Math.max(-limitX, state.offsetX)),
        offsetY: Math.min(limitY, Math.max(-limitY, state.offsetY)),
    };
}

/**
 * Ukuran keluaran: mengikuti jumlah piksel sumber yang benar-benar terlihat
 * (tanpa upscale berlebihan), dibatasi lebar maksimum.
 */
export function outputSize(state: CropState, natural: Size, viewport: Size, maxWidth: number): Size {
    const img = rotatedSize(natural, state.rotation);
    const scale = baseScale(img, viewport, state.mode) * state.zoom;
    const sourcePixelsAcross = viewport.width / scale;
    const width = Math.max(1, Math.round(Math.min(maxWidth, sourcePixelsAcross)));
    return { width, height: Math.max(1, Math.round(width / state.aspect)) };
}

/** Warna latar untuk mode contain (diambil dari token CSS bila tersedia). */
export function backgroundColor(kind: BackgroundKind): string {
    const css = typeof window !== 'undefined' ? getComputedStyle(document.documentElement) : null;
    const token = (name: string, fallback: string) => css?.getPropertyValue(name).trim() || fallback;
    if (kind === 'dark') return token('--color-neutral-900', 'black');
    if (kind === 'brand') return token('--color-primary-900', 'navy');
    return token('--color-neutral-0', 'white');
}

/**
 * Gambar hasil ke canvas berukuran `target`.
 * `viewport` adalah ukuran area editor tempat offset dihitung.
 */
export function renderCrop(
    ctx: CanvasRenderingContext2D,
    image: CanvasImageSource,
    natural: Size,
    state: CropState,
    viewport: Size,
    target: Size,
): void {
    const k = target.width / viewport.width;
    const img = rotatedSize(natural, state.rotation);
    const scale = baseScale(img, viewport, state.mode) * state.zoom * k;

    ctx.save();
    ctx.clearRect(0, 0, target.width, target.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (state.mode === 'contain') {
        if (state.background === 'blur') {
            // Latar: gambar yang sama diperbesar (cover) lalu diburamkan
            const coverScale = baseScale(img, target, 'cover') * 1.1;
            ctx.save();
            ctx.filter = `blur(${Math.round(Math.max(target.width, target.height) / 40)}px) brightness(0.85)`;
            drawImage(ctx, image, natural, state, target.width / 2, target.height / 2, coverScale);
            ctx.restore();
        } else {
            ctx.fillStyle = backgroundColor(state.background);
            ctx.fillRect(0, 0, target.width, target.height);
        }
    }

    drawImage(ctx, image, natural, state, target.width / 2 + state.offsetX * k, target.height / 2 + state.offsetY * k, scale);
    ctx.restore();
}

function drawImage(
    ctx: CanvasRenderingContext2D,
    image: CanvasImageSource,
    natural: Size,
    state: CropState,
    cx: number,
    cy: number,
    scale: number,
): void {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((state.rotation * Math.PI) / 2);
    ctx.scale(state.flipX ? -1 : 1, 1);
    const w = natural.width * scale;
    const h = natural.height * scale;
    ctx.drawImage(image, -w / 2, -h / 2, w, h);
    ctx.restore();
}

/** Ekspor canvas ke File WebP (fallback JPEG), menurunkan kualitas sampai di bawah batas ukuran. */
export async function canvasToFile(canvas: HTMLCanvasElement, baseName: string, maxBytes: number): Promise<File> {
    const toBlob = (type: string, quality: number) =>
        new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, quality));

    let type = 'image/webp';
    const probe = await toBlob(type, 0.9);
    if (!probe || probe.type !== 'image/webp') type = 'image/jpeg';

    let quality = 0.9;
    let blob = type === 'image/webp' && probe ? probe : await toBlob(type, quality);
    while (blob && blob.size > maxBytes && quality > 0.5) {
        quality -= 0.1;
        blob = await toBlob(type, quality);
    }
    if (!blob) throw new Error('Gagal memproses gambar.');

    const ext = type === 'image/webp' ? 'webp' : 'jpg';
    const name = `${baseName.replace(/\.[^.]+$/, '') || 'gambar'}.${ext}`;
    return new File([blob], name, { type, lastModified: Date.now() });
}
