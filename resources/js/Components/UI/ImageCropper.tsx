import { useCallback, useEffect, useRef, useState, KeyboardEvent, PointerEvent } from 'react';
import {
    AlertTriangle,
    Expand,
    FlipHorizontal2,
    Loader2,
    Maximize,
    RotateCcw,
    RotateCw,
    Undo2,
    ZoomIn,
    ZoomOut,
} from 'lucide-react';
import { Modal } from '@/Components/UI/Modal';
import { Button } from '@/Components/UI/Button';
import { cn } from '@/lib/utils';
import {
    ASPECT_PRESETS,
    BackgroundKind,
    CropState,
    FitMode,
    MAX_ZOOM,
    MIN_ZOOM,
    Size,
    canvasToFile,
    clampOffset,
    clampZoom,
    outputSize,
    renderCrop,
    rotatedSize,
} from '@/lib/imageCrop';

export interface ImageCropperProps {
    isOpen: boolean;
    /** URL sumber (object URL dari file, atau URL gambar yang sudah ada). */
    src: string | null;
    fileName: string;
    /** Kunci preset rasio yang boleh dipilih; default semua. */
    aspects?: string[];
    defaultAspect?: string;
    /** Lebar maksimum hasil (px). */
    maxOutputWidth?: number;
    /** Lebar minimum yang dianggap cukup tajam; di bawahnya diberi peringatan. */
    recommendedWidth?: number;
    maxBytes: number;
    onCancel: () => void;
    onApply: (file: File, aspectKey: string) => void;
}

const BACKGROUNDS: Array<{ key: BackgroundKind; label: string; swatch: string }> = [
    { key: 'blur', label: 'Blur', swatch: 'bg-gradient-to-br from-neutral-300 to-neutral-500' },
    { key: 'light', label: 'Putih', swatch: 'bg-white' },
    { key: 'dark', label: 'Gelap', swatch: 'bg-neutral-900' },
    { key: 'brand', label: 'Navy', swatch: 'bg-primary-900' },
];

const MAX_PREVIEW_HEIGHT_VH = 0.55;

function initialState(aspect: number): CropState {
    return { aspect, mode: 'cover', background: 'blur', zoom: 1, offsetX: 0, offsetY: 0, rotation: 0, flipX: false };
}

export function ImageCropper({
    isOpen,
    src,
    fileName,
    aspects,
    defaultAspect = '16:9',
    maxOutputWidth = 1920,
    recommendedWidth = 1200,
    maxBytes,
    onCancel,
    onApply,
}: ImageCropperProps) {
    const presets = ASPECT_PRESETS.filter((p) => !aspects || aspects.includes(p.key));
    const [aspectKey, setAspectKey] = useState(defaultAspect);
    const [natural, setNatural] = useState<Size | null>(null);
    const [state, setState] = useState<CropState>(() => initialState(16 / 9));
    const [viewport, setViewport] = useState<Size>({ width: 0, height: 0 });
    const [loadError, setLoadError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    const imageRef = useRef<HTMLImageElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);
    const pointers = useRef(new Map<number, { x: number; y: number }>());
    const pinchStart = useRef<{ distance: number; zoom: number } | null>(null);

    const ratioFor = useCallback(
        (key: string, nat: Size | null, rotation: number): number => {
            const preset = ASPECT_PRESETS.find((p) => p.key === key);
            if (preset?.ratio) return preset.ratio;
            const img = nat ? rotatedSize(nat, rotation) : { width: 16, height: 9 };
            return img.width / img.height;
        },
        [],
    );

    // Muat gambar sumber setiap kali editor dibuka dengan src baru
    useEffect(() => {
        if (!isOpen || !src) return;
        setLoadError(null);
        setNatural(null);
        setAspectKey(defaultAspect);
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            imageRef.current = img;
            const nat = { width: img.naturalWidth, height: img.naturalHeight };
            setNatural(nat);
            setState(initialState(ratioFor(defaultAspect, nat, 0)));
        };
        img.onerror = () => setLoadError('Gambar tidak dapat dimuat untuk diedit.');
        img.src = src;
    }, [isOpen, src, defaultAspect, ratioFor]);

    // Ukuran viewport mengikuti lebar bingkai & rasio aktif
    useEffect(() => {
        const frame = frameRef.current;
        if (!frame || !isOpen) return;
        const update = () => {
            const maxH = window.innerHeight * MAX_PREVIEW_HEIGHT_VH;
            let width = frame.clientWidth;
            let height = width / state.aspect;
            if (height > maxH) {
                height = maxH;
                width = height * state.aspect;
            }
            setViewport({ width: Math.round(width), height: Math.round(height) });
        };
        update();
        const ro = new ResizeObserver(update);
        ro.observe(frame);
        return () => ro.disconnect();
    }, [isOpen, state.aspect, natural]);

    // Gambar ulang pratinjau
    useEffect(() => {
        const canvas = canvasRef.current;
        const img = imageRef.current;
        if (!canvas || !img || !natural || viewport.width === 0) return;
        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(viewport.width * dpr);
        canvas.height = Math.round(viewport.height * dpr);
        // Ukuran tampilan CSS = viewport; resolusi internal mengikuti DPR agar tajam
        canvas.style.width = `${viewport.width}px`;
        canvas.style.height = `${viewport.height}px`;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        renderCrop(ctx, img, natural, state, viewport, { width: canvas.width, height: canvas.height });
    }, [state, natural, viewport]);

    /** Terapkan perubahan state lalu jaga offset tetap di dalam batas. */
    const update = useCallback(
        (patch: Partial<CropState>) => {
            setState((prev) => {
                const next = { ...prev, ...patch };
                if (!natural || viewport.width === 0) return next;
                return { ...next, ...clampOffset(next, natural, viewport) };
            });
        },
        [natural, viewport],
    );

    // Viewport berubah (resize/rasio) -> pastikan offset tetap valid
    useEffect(() => {
        update({});
    }, [viewport, update]);

    const selectAspect = (key: string) => {
        setAspectKey(key);
        update({ aspect: ratioFor(key, natural, state.rotation), zoom: 1, offsetX: 0, offsetY: 0 });
    };

    const rotate = (dir: 1 | -1) => {
        const rotation = (state.rotation + dir + 4) % 4;
        update({ rotation, aspect: ratioFor(aspectKey, natural, rotation), zoom: 1, offsetX: 0, offsetY: 0 });
    };

    const setMode = (mode: FitMode) => update({ mode, zoom: 1, offsetX: 0, offsetY: 0 });

    const reset = () => {
        setAspectKey(defaultAspect);
        setState(initialState(ratioFor(defaultAspect, natural, 0)));
    };

    // Geser & cubit (pointer events: mouse, sentuh, pena)
    const onPointerDown = (e: PointerEvent<HTMLCanvasElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            pinchStart.current = { distance: Math.hypot(a.x - b.x, a.y - b.y), zoom: state.zoom };
        }
    };

    const onPointerMove = (e: PointerEvent<HTMLCanvasElement>) => {
        const prev = pointers.current.get(e.pointerId);
        if (!prev) return;
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (pointers.current.size === 2 && pinchStart.current) {
            const [a, b] = [...pointers.current.values()];
            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            update({ zoom: clampZoom((pinchStart.current.zoom * distance) / pinchStart.current.distance) });
            return;
        }
        update({ offsetX: state.offsetX + (e.clientX - prev.x), offsetY: state.offsetY + (e.clientY - prev.y) });
    };

    const onPointerUp = (e: PointerEvent<HTMLCanvasElement>) => {
        pointers.current.delete(e.pointerId);
        if (pointers.current.size < 2) pinchStart.current = null;
    };

    // Zoom dengan roda mouse (listener non-pasif agar halaman tidak ikut tergulir)
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const onWheel = (e: WheelEvent) => {
            e.preventDefault();
            setState((prev) => {
                const next = { ...prev, zoom: clampZoom(prev.zoom * (e.deltaY < 0 ? 1.08 : 1 / 1.08)) };
                return natural && viewport.width ? { ...next, ...clampOffset(next, natural, viewport) } : next;
            });
        };
        canvas.addEventListener('wheel', onWheel, { passive: false });
        return () => canvas.removeEventListener('wheel', onWheel);
    }, [natural, viewport]);

    const onKeyDown = (e: KeyboardEvent<HTMLCanvasElement>) => {
        const step = e.shiftKey ? 40 : 10;
        const moves: Record<string, Partial<CropState>> = {
            ArrowLeft: { offsetX: state.offsetX - step },
            ArrowRight: { offsetX: state.offsetX + step },
            ArrowUp: { offsetY: state.offsetY - step },
            ArrowDown: { offsetY: state.offsetY + step },
            '+': { zoom: clampZoom(state.zoom + 0.1) },
            '=': { zoom: clampZoom(state.zoom + 0.1) },
            '-': { zoom: clampZoom(state.zoom - 0.1) },
        };
        if (moves[e.key]) {
            e.preventDefault();
            update(moves[e.key]);
        }
    };

    const output = natural && viewport.width ? outputSize(state, natural, viewport, maxOutputWidth) : null;
    const lowResolution = output !== null && output.width < Math.min(recommendedWidth, maxOutputWidth);

    const apply = async () => {
        const img = imageRef.current;
        if (!img || !natural || !output) return;
        setBusy(true);
        try {
            const canvas = document.createElement('canvas');
            canvas.width = output.width;
            canvas.height = output.height;
            const ctx = canvas.getContext('2d');
            if (!ctx) throw new Error('Canvas tidak tersedia.');
            renderCrop(ctx, img, natural, state, viewport, output);
            const file = await canvasToFile(canvas, fileName, maxBytes);
            onApply(file, aspectKey);
        } catch (err) {
            setLoadError((err as Error).message || 'Gagal memproses gambar.');
        } finally {
            setBusy(false);
        }
    };

    const chip = (active: boolean) =>
        cn(
            'rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-150',
            active
                ? 'border-primary-600 bg-primary-600 text-white'
                : 'border-neutral-200 bg-white text-neutral-700 hover:border-primary-300 hover:text-primary-700',
        );

    return (
        <Modal isOpen={isOpen} onClose={onCancel} title="Atur Gambar" size="2xl">
            <div className="flex flex-col gap-4">
                {/* Rasio */}
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Rasio aspek">
                    <span className="mr-1 text-xs font-medium text-neutral-500">Rasio</span>
                    {presets.map((p) => (
                        <button
                            key={p.key}
                            type="button"
                            onClick={() => selectAspect(p.key)}
                            aria-pressed={aspectKey === p.key}
                            className={chip(aspectKey === p.key)}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>

                {/* Mode */}
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Mode penyesuaian">
                    <span className="mr-1 text-xs font-medium text-neutral-500">Mode</span>
                    <button type="button" onClick={() => setMode('cover')} aria-pressed={state.mode === 'cover'} className={chip(state.mode === 'cover')}>
                        <Maximize className="mr-1 inline h-3.5 w-3.5" />
                        Isi bingkai (potong)
                    </button>
                    <button type="button" onClick={() => setMode('contain')} aria-pressed={state.mode === 'contain'} className={chip(state.mode === 'contain')}>
                        <Expand className="mr-1 inline h-3.5 w-3.5" />
                        Utuh (tanpa potong)
                    </button>
                    {state.mode === 'contain' && (
                        <div className="ml-auto flex items-center gap-1.5" role="group" aria-label="Latar belakang">
                            <span className="text-xs text-neutral-500">Latar</span>
                            {BACKGROUNDS.map((bg) => (
                                <button
                                    key={bg.key}
                                    type="button"
                                    onClick={() => update({ background: bg.key })}
                                    aria-pressed={state.background === bg.key}
                                    title={bg.label}
                                    aria-label={`Latar ${bg.label}`}
                                    className={cn(
                                        'h-6 w-6 rounded-full border-2 transition-transform duration-150',
                                        bg.swatch,
                                        state.background === bg.key ? 'scale-110 border-primary-600' : 'border-neutral-200',
                                    )}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Area edit */}
                <div ref={frameRef} className="flex w-full justify-center">
                    {loadError ? (
                        <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl bg-red-50 text-sm text-red-700">
                            <AlertTriangle className="h-6 w-6" />
                            {loadError}
                        </div>
                    ) : !natural ? (
                        <div className="flex aspect-video w-full items-center justify-center rounded-xl bg-neutral-100">
                            <Loader2 className="h-6 w-6 animate-spin text-primary-600" />
                        </div>
                    ) : (
                        <div className="relative overflow-hidden rounded-xl bg-[repeating-conic-gradient(var(--color-neutral-100)_0%_25%,var(--color-neutral-0)_0%_50%)] bg-[length:20px_20px] shadow-inner ring-1 ring-neutral-200">
                            <canvas
                                ref={canvasRef}
                                tabIndex={0}
                                role="img"
                                aria-label="Area atur gambar. Seret untuk menggeser, roda mouse atau cubit untuk zoom, tombol panah untuk menggeser."
                                onPointerDown={onPointerDown}
                                onPointerMove={onPointerMove}
                                onPointerUp={onPointerUp}
                                onPointerCancel={onPointerUp}
                                onKeyDown={onKeyDown}
                                className="block cursor-grab touch-none outline-none focus-visible:ring-2 focus-visible:ring-primary-500 active:cursor-grabbing"
                            />
                            {/* Garis bantu sepertiga */}
                            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                                {Array.from({ length: 9 }).map((_, i) => (
                                    <div key={i} className="border border-white/25" />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Kontrol */}
                <div className="flex flex-wrap items-center gap-3">
                    <div className="flex min-w-[220px] flex-1 items-center gap-2">
                        <button
                            type="button"
                            onClick={() => update({ zoom: clampZoom(state.zoom - 0.1) })}
                            aria-label="Perkecil"
                            className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100"
                        >
                            <ZoomOut className="h-4 w-4" />
                        </button>
                        <input
                            type="range"
                            min={MIN_ZOOM}
                            max={MAX_ZOOM}
                            step={0.01}
                            value={state.zoom}
                            onChange={(e) => update({ zoom: clampZoom(Number(e.target.value)) })}
                            aria-label="Zoom"
                            className="flex-1 accent-primary-600"
                        />
                        <button
                            type="button"
                            onClick={() => update({ zoom: clampZoom(state.zoom + 0.1) })}
                            aria-label="Perbesar"
                            className="rounded-lg p-1.5 text-neutral-600 hover:bg-neutral-100"
                        >
                            <ZoomIn className="h-4 w-4" />
                        </button>
                        <span className="w-12 text-right text-xs tabular-nums text-neutral-500">{Math.round(state.zoom * 100)}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <button type="button" onClick={() => rotate(-1)} aria-label="Putar ke kiri" title="Putar ke kiri" className="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100">
                            <RotateCcw className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={() => rotate(1)} aria-label="Putar ke kanan" title="Putar ke kanan" className="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100">
                            <RotateCw className="h-4 w-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => update({ flipX: !state.flipX })}
                            aria-pressed={state.flipX}
                            aria-label="Cerminkan"
                            title="Cerminkan"
                            className={cn('rounded-lg p-2 hover:bg-neutral-100', state.flipX ? 'text-primary-600' : 'text-neutral-600')}
                        >
                            <FlipHorizontal2 className="h-4 w-4" />
                        </button>
                        <button type="button" onClick={reset} aria-label="Atur ulang" title="Atur ulang" className="rounded-lg p-2 text-neutral-600 hover:bg-neutral-100">
                            <Undo2 className="h-4 w-4" />
                        </button>
                    </div>
                </div>

                {/* Info hasil */}
                {natural && output && (
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-neutral-50 px-3 py-2 text-xs text-neutral-600">
                        <span>
                            Asli {natural.width}×{natural.height}px → hasil{' '}
                            <strong className="text-neutral-900">
                                {output.width}×{output.height}px
                            </strong>
                        </span>
                        {lowResolution ? (
                            <span className="inline-flex items-center gap-1 font-medium text-amber-700">
                                <AlertTriangle className="h-3.5 w-3.5" />
                                Resolusi rendah, gambar bisa tampak buram
                            </span>
                        ) : (
                            <span className="text-neutral-500">Seret untuk menggeser · roda mouse/cubit untuk zoom</span>
                        )}
                    </div>
                )}

                <div className="flex justify-end gap-2 border-t border-neutral-100 pt-4">
                    <Button type="button" variant="outline" onClick={onCancel} disabled={busy}>
                        Batal
                    </Button>
                    <Button type="button" onClick={() => void apply()} disabled={busy || !natural || !!loadError}>
                        {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Terapkan
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

export default ImageCropper;
