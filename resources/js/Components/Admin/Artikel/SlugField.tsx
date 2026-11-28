import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Link2, Link2Off, Loader2, Sparkles, XCircle } from 'lucide-react';
import { cn, slugify } from '@/lib/utils';
import { statusPop } from '@/lib/motion';

type SlugStatus = 'idle' | 'checking' | 'available' | 'taken' | 'error';

interface CekSlugResponse {
    slug: string;
    available: boolean;
    suggestion: string | null;
}

interface SlugFieldProps {
    value: string;
    title: string;
    articleId?: number;
    /** Ikuti judul secara otomatis sejak awal (true untuk artikel baru). */
    initialAuto: boolean;
    error?: string;
    onChange: (slug: string) => void;
}

const DEBOUNCE_MS = 450;

export default function SlugField({ value, title, articleId, initialAuto, error, onChange }: SlugFieldProps) {
    const inputId = useId();
    const helpId = `${inputId}-help`;
    const [auto, setAuto] = useState(initialAuto);
    const [status, setStatus] = useState<SlugStatus>('idle');
    const [suggestion, setSuggestion] = useState<string | null>(null);
    const originalSlug = useRef(value);
    const onChangeRef = useRef(onChange);

    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    // Slug mengikuti judul selama mode otomatis aktif
    useEffect(() => {
        if (!auto) return;
        const next = slugify(title);
        if (next !== value) onChangeRef.current(next);
        // value sengaja tidak menjadi dependency agar tidak menimpa saran slug unik
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [title, auto]);

    // Cek ketersediaan slug (debounce + batalkan request lama)
    useEffect(() => {
        const slug = slugify(value);
        if (!slug) {
            setStatus('idle');
            setSuggestion(null);
            return;
        }
        if (articleId && slug === originalSlug.current) {
            setStatus('available');
            setSuggestion(null);
            return;
        }

        setStatus('checking');
        const controller = new AbortController();
        const timer = window.setTimeout(async () => {
            try {
                const params: Record<string, string | number> = { slug };
                if (articleId) params.ignore_id = articleId;
                const res = await fetch(route('admin.artikel.cek-slug', params), {
                    headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
                    signal: controller.signal,
                });
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const json = (await res.json()) as CekSlugResponse;
                if (json.available) {
                    setStatus('available');
                    setSuggestion(null);
                } else if (auto && json.suggestion) {
                    // Mode otomatis: langsung pakai slug unik yang disarankan
                    onChangeRef.current(json.suggestion);
                } else {
                    setStatus('taken');
                    setSuggestion(json.suggestion);
                }
            } catch (e) {
                if ((e as Error).name !== 'AbortError') setStatus('error');
            }
        }, DEBOUNCE_MS);

        return () => {
            controller.abort();
            window.clearTimeout(timer);
        };
    }, [value, articleId, auto]);

    const handleManualChange = (raw: string) => {
        setAuto(false);
        onChange(slugify(raw, false));
    };

    const toggleAuto = () => {
        if (auto) {
            setAuto(false);
            return;
        }
        setAuto(true);
        onChange(slugify(title));
    };

    let message = 'Slug dibuat otomatis dari judul.';
    if (error) message = error;
    else if (status === 'checking') message = 'Memeriksa ketersediaan slug…';
    else if (status === 'available') message = 'Slug tersedia dan siap dipakai.';
    else if (status === 'taken') message = 'Slug sudah dipakai artikel lain.';
    else if (status === 'error') message = 'Gagal memeriksa slug. Akan divalidasi saat disimpan.';

    const tone: 'danger' | 'success' | 'neutral' =
        error || status === 'taken' ? 'danger' : status === 'available' ? 'success' : 'neutral';

    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-3">
                <label htmlFor={inputId} className="block text-sm font-medium text-neutral-700">
                    Slug URL
                </label>
                <button
                    type="button"
                    onClick={toggleAuto}
                    aria-pressed={auto}
                    className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors duration-200',
                        auto
                            ? 'border-primary-200 bg-primary-50 text-primary-700 hover:bg-primary-100'
                            : 'border-neutral-200 bg-white text-neutral-600 hover:border-primary-200 hover:text-primary-700',
                    )}
                >
                    {auto ? <Link2 className="h-3.5 w-3.5" /> : <Link2Off className="h-3.5 w-3.5" />}
                    {auto ? 'Mengikuti judul' : 'Ikuti judul'}
                </button>
            </div>

            <div
                className={cn(
                    'flex items-stretch overflow-hidden rounded-xl border bg-white transition-all duration-200 focus-within:ring-2',
                    tone === 'danger' && 'border-red-300 focus-within:ring-red-100',
                    tone === 'success' && 'border-emerald-300 focus-within:ring-emerald-100',
                    tone === 'neutral' && 'border-neutral-200 focus-within:border-primary-400 focus-within:ring-primary-100',
                )}
            >
                <span className="flex items-center border-r border-neutral-200 bg-neutral-50 px-3 font-mono text-xs text-neutral-500 select-none">
                    /berita/
                </span>
                <input
                    id={inputId}
                    type="text"
                    value={value}
                    onChange={(e) => handleManualChange(e.target.value)}
                    onBlur={() => onChange(slugify(value))}
                    placeholder="judul-artikel-anda"
                    spellCheck={false}
                    autoComplete="off"
                    aria-invalid={tone === 'danger'}
                    aria-describedby={helpId}
                    className="min-w-0 flex-1 bg-transparent px-3 py-2.5 font-mono text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                />
                <span className="flex w-10 items-center justify-center" aria-hidden="true">
                    <AnimatePresence mode="wait" initial={false}>
                        {status === 'checking' && (
                            <motion.span key="checking" variants={statusPop} initial="hidden" animate="visible" exit="hidden">
                                <Loader2 className="h-4 w-4 animate-spin text-primary-600" />
                            </motion.span>
                        )}
                        {status !== 'checking' && tone === 'success' && (
                            <motion.span key="ok" variants={statusPop} initial="hidden" animate="visible" exit="hidden">
                                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            </motion.span>
                        )}
                        {status !== 'checking' && tone === 'danger' && (
                            <motion.span key="taken" variants={statusPop} initial="hidden" animate="visible" exit="hidden">
                                <XCircle className="h-4 w-4 text-red-500" />
                            </motion.span>
                        )}
                    </AnimatePresence>
                </span>
            </div>

            <div className="flex min-h-5 flex-wrap items-center gap-x-2 gap-y-1">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                        key={`${status}-${error ?? ''}`}
                        id={helpId}
                        role="status"
                        aria-live="polite"
                        variants={statusPop}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className={cn(
                            'origin-left text-xs',
                            tone === 'danger' && 'text-red-600',
                            tone === 'success' && 'text-emerald-700',
                            tone === 'neutral' && 'text-neutral-500',
                        )}
                    >
                        {message}
                    </motion.p>
                </AnimatePresence>
                {status === 'taken' && suggestion && (
                    <button
                        type="button"
                        onClick={() => onChange(suggestion)}
                        className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2 py-0.5 font-mono text-xs text-primary-700 transition-colors duration-150 hover:bg-primary-100"
                    >
                        <Sparkles className="h-3 w-3" />
                        Gunakan {suggestion}
                    </button>
                )}
            </div>
        </div>
    );
}
