import React, { useRef, useState, useCallback, useEffect } from 'react';
import { Head, Link, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Button } from '@/Components/UI/Button';
import { ConfirmDialog } from '@/Components/UI/ConfirmDialog';
import { ArrowLeft, UploadCloud, X, ImageIcon, GripVertical, Crop, Upload } from 'lucide-react';
import { ImageCropper } from '@/Components/UI/ImageCropper';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';

interface Photo {
    id: number;
    url: string;
    preview_url: string;
    name: string;
    size: string;
    sort_order: number;
}

interface GalleryVideo {
    id: number;
    url: string;
    name: string;
    size: string;
    sort_order: number;
}

/** Foto yang sudah dipilih namun belum diunggah. */
interface StagedPhoto {
    id: string;
    file: File;
    /** URL file asli (sumber editor, kualitas penuh). */
    source: string;
    /** URL pratinjau (asli atau hasil edit). */
    preview: string;
    edited: boolean;
}

const MAX_PER_UPLOAD = 20;
const MAX_MB = 20;

interface Galeri {
    id: number;
    judul_id: string;
    event_date: string | null;
}

interface Props {
    galeri: Galeri;
    photos: Photo[];
    videos?: GalleryVideo[];
}

export default function Show({ galeri, photos: initialPhotos, videos: initialVideos = [] }: Props) {
    const [photos, setPhotos] = useState<Photo[]>([]);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [deleteVideoId, setDeleteVideoId] = useState<number | null>(null);
    const [isDraggingUpload, setIsDraggingUpload] = useState(false);

    const videoForm = useForm<{ videos: File[] }>({
        videos: [],
    });

    const handleVideoUpload = (e: React.FormEvent) => {
        e.preventDefault();
        if (videoForm.data.videos.length === 0) return;
        videoForm.post(route('admin.galeri.uploadVideo', { galeri: galeri.id }), {
            forceFormData: true,
            onSuccess: () => {
                videoForm.reset();
                toast.success('Video berhasil diupload.');
            },
            onError: () => {
                toast.error('Gagal mengupload video. Pastikan format MP4/WebM dan maks 50MB.');
            },
        });
    };

    const handleDeleteVideo = () => {
        if (!deleteVideoId) return;
        router.delete(route('admin.galeri.deleteVideo', { mediaId: deleteVideoId }), {
            onSuccess: () => {
                setDeleteVideoId(null);
                toast.success('Video berhasil dihapus.');
            },
        });
    };

    // Sort logic
    const [draggedPhotoIndex, setDraggedPhotoIndex] = useState<number | null>(null);

    useEffect(() => {
        setPhotos(initialPhotos.sort((a, b) => a.sort_order - b.sort_order));
    }, [initialPhotos]);

    const { data, setData, post, processing, progress, reset, errors } = useForm<{ photos: File[] }>({
        photos: [],
    });

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [staged, setStaged] = useState<StagedPhoto[]>([]);
    const [cropId, setCropId] = useState<string | null>(null);
    const cropItem = staged.find((item) => item.id === cropId) ?? null;

    // Lepas object URL saat halaman ditinggalkan
    const stagedRef = useRef<StagedPhoto[]>([]);
    stagedRef.current = staged;
    useEffect(() => {
        return () => {
            stagedRef.current.forEach((item) => {
                URL.revokeObjectURL(item.source);
                if (item.preview !== item.source) URL.revokeObjectURL(item.preview);
            });
        };
    }, []);

    /** Pilih file -> masuk antrean pratinjau (belum diunggah) agar bisa diatur dulu. */
    const handleUploadFiles = (files: File[]) => {
        const slots = MAX_PER_UPLOAD - staged.length;
        const validFiles = Array.from(files).filter(file => {
            if (!file.type.startsWith('image/')) {
                toast.error(`${file.name} bukan berupa file gambar.`);
                return false;
            }
            if (file.size > MAX_MB * 1024 * 1024) {
                toast.error(`${file.name} melebihi batas ${MAX_MB}MB.`);
                return false;
            }
            return true;
        });

        if (validFiles.length === 0) return;
        if (validFiles.length > slots) {
            toast.error(`Maksimal ${MAX_PER_UPLOAD} foto per unggahan. ${validFiles.length - Math.max(slots, 0)} foto tidak ditambahkan.`);
        }

        const added = validFiles.slice(0, Math.max(slots, 0)).map((file) => {
            const url = URL.createObjectURL(file);
            return { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, file, source: url, preview: url, edited: false };
        });
        setStaged((prev) => [...prev, ...added]);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const removeStaged = (id: string) => {
        setStaged((prev) => {
            const item = prev.find((p) => p.id === id);
            if (item) {
                URL.revokeObjectURL(item.source);
                if (item.preview !== item.source) URL.revokeObjectURL(item.preview);
            }
            return prev.filter((p) => p.id !== id);
        });
    };

    const clearStaged = () => {
        staged.forEach((item) => {
            URL.revokeObjectURL(item.source);
            if (item.preview !== item.source) URL.revokeObjectURL(item.preview);
        });
        setStaged([]);
    };

    const handleCropApply = (file: File) => {
        if (!cropId) return;
        setStaged((prev) =>
            prev.map((item) => {
                if (item.id !== cropId) return item;
                if (item.preview !== item.source) URL.revokeObjectURL(item.preview);
                return { ...item, file, preview: URL.createObjectURL(file), edited: true };
            }),
        );
        setCropId(null);
    };

    const uploadStaged = () => {
        if (staged.length === 0) return;
        router.post(route('admin.galeri.uploadFoto', { galeri: galeri.id } as any), {
            _method: 'post',
            photos: staged.map((item) => item.file),
        }, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`${staged.length} foto berhasil diunggah.`);
                clearStaged();
                reset();
            },
            onError: (err) => {
                Object.values(err).forEach((msg) => toast.error(msg as string));
            }
        });
    };

    const handleDelete = () => {
        if (!deleteId) return;
        router.delete(route('admin.galeri.deleteFoto', { mediaId: deleteId } as any), {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Foto dihapus.');
                setDeleteId(null);
            },
        });
    };

    const handleDragStart = (index: number) => {
        setDraggedPhotoIndex(index);
    };

    const handleDragEnter = (index: number) => {
        if (draggedPhotoIndex === null || draggedPhotoIndex === index) return;

        const newPhotos = [...photos];
        const draggedItem = newPhotos[draggedPhotoIndex];
        newPhotos.splice(draggedPhotoIndex, 1);
        newPhotos.splice(index, 0, draggedItem);

        setDraggedPhotoIndex(index);
        setPhotos(newPhotos);
    };

    const handleDragEnd = () => {
        setDraggedPhotoIndex(null);
        toast('Urutan foto diubah (visual only).', { icon: 'ℹ️' });
    };

    return (
        <AdminLayout title={`Album: ${galeri.judul_id}`}>
            <Head title={`Album: ${galeri.judul_id}`} />

            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href={route('admin.galeri.index')}>
                        <Button variant="outline" size="sm" className="px-3">
                            <ArrowLeft className="w-5 h-5" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 leading-tight">
                            {galeri.judul_id}
                        </h1>
                        <p className="text-sm text-gray-500 mt-1">
                            Kelola koleksi foto dalam album ini
                        </p>
                    </div>
                </div>
                <Link href={route('admin.galeri.edit', { galeri: galeri.id } as any)}>
                    <Button>Edit Album</Button>
                </Link>
            </div>

            <div className="space-y-6 lg:space-y-8">
                {/* UPOLAD ZONE */}
                <div>
                    <div
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => { e.preventDefault(); setIsDraggingUpload(true); }}
                        onDragLeave={(e) => { e.preventDefault(); setIsDraggingUpload(false); }}
                        onDrop={(e) => {
                            e.preventDefault();
                            setIsDraggingUpload(false);
                            if (e.dataTransfer.files) handleUploadFiles(Array.from(e.dataTransfer.files));
                        }}
                        className={cn(
                            "w-full h-32 md:h-48 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 text-center transition-all cursor-pointer group",
                            isDraggingUpload ? "border-blue-500 bg-blue-50" : "border-neutral-300 hover:border-blue-400 hover:bg-neutral-50"
                        )}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            multiple
                            accept="image/jpeg,image/png,image/webp,image/jpg"
                            onChange={(e) => {
                                if (e.target.files) handleUploadFiles(Array.from(e.target.files));
                            }}
                        />
                        <UploadCloud className={cn("w-10 h-10 mb-3", isDraggingUpload ? "text-blue-500" : "text-neutral-400 group-hover:text-blue-500")} />
                        <p className="text-sm font-semibold text-neutral-800 mb-1">Upload Foto Baru</p>
                        <p className="text-xs text-neutral-500">Drag & drop atau klik untuk memilih file.</p>
                        <p className="text-[10px] text-neutral-400 mt-2">Maks {MAX_PER_UPLOAD} foto/unggahan, {MAX_MB}MB/foto. Foto bisa diatur sebelum diunggah.</p>
                    </div>
                    {staged.length > 0 && (
                        <div className="mt-4 rounded-xl border border-primary-200 bg-primary-50/40 p-4">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                <p className="text-sm font-semibold text-neutral-800">
                                    Siap diunggah ({staged.length})
                                </p>
                                <div className="flex items-center gap-2">
                                    <Button type="button" variant="outline" size="sm" onClick={clearStaged} disabled={!!progress}>
                                        Batal
                                    </Button>
                                    <Button type="button" size="sm" onClick={uploadStaged} disabled={!!progress}>
                                        <Upload className="mr-1.5 h-4 w-4" />
                                        Unggah {staged.length} foto
                                    </Button>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4">
                                {staged.map((item) => (
                                    <div key={item.id} className="group relative aspect-square overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100">
                                        <img src={item.preview} alt={item.file.name} className="h-full w-full object-cover" />
                                        {item.edited && (
                                            <span className="absolute left-1 top-1 rounded bg-primary-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                                                Diatur
                                            </span>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => removeStaged(item.id)}
                                            aria-label={`Hapus ${item.file.name} dari antrean`}
                                            className="absolute right-1 top-1 rounded-full bg-red-600 p-1 text-white shadow-sm hover:bg-red-700"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setCropId(item.id)}
                                            className="absolute bottom-1 left-1 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-neutral-800 shadow-sm hover:bg-white"
                                        >
                                            <Crop className="h-3 w-3" />
                                            Atur
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    {progress && (
                        <div className="mt-4 p-4 border rounded-lg bg-neutral-50 shadow-sm border-neutral-200">
                            <p className="text-sm font-semibold mb-2">Mengunggah Foto...</p>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{ width: `${progress.percentage}%` }}></div>
                            </div>
                            <p className="text-xs mt-1 text-right">{progress.percentage}%</p>
                        </div>
                    )}
                </div>

                {/* PHOTOS GRID */}
                <div>
                    {photos.length === 0 ? (
                        <div className="bg-white rounded-xl border border-neutral-100 p-16 text-center flex flex-col items-center justify-center">
                            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mb-4 text-neutral-400">
                                <ImageIcon className="w-8 h-8" />
                            </div>
                            <h3 className="text-lg font-bold text-neutral-900 mb-1">Belum ada foto</h3>
                            <p className="text-neutral-500">
                                Silakan unggah foto menggunakan area di sebelah kiri.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                            {photos.map((photo, index) => (
                                <div
                                    key={photo.id}
                                    draggable
                                    onDragStart={() => handleDragStart(index)}
                                    onDragEnter={() => handleDragEnter(index)}
                                    onDragEnd={handleDragEnd}
                                    onDragOver={(e) => e.preventDefault()}
                                    className="group relative aspect-square rounded-xl bg-neutral-100 overflow-hidden shadow-sm border border-neutral-200 cursor-grab active:cursor-grabbing hover:shadow-md transition-all"
                                >
                                    <img
                                        src={photo.preview_url}
                                        alt={photo.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />

                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                                        <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setDeleteId(photo.id); }}
                                                className="p-1.5 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors shadow-sm"
                                                title="Hapus foto"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <div className="text-white text-xs opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                                            <GripVertical className="w-4 h-4 opacity-70" />
                                            <span className="truncate flex-1 font-medium">{photo.name}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Video Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-neutral-100 p-6 space-y-5 mt-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 pb-4">
                        <div>
                            <h2 className="text-lg font-semibold text-neutral-900">
                                Video Album ({initialVideos.length})
                            </h2>
                            <p className="text-xs text-neutral-500 mt-0.5">
                                Upload video kegiatan (MP4/WebM, maks 50MB per file).
                            </p>
                        </div>
                        <form onSubmit={handleVideoUpload} className="flex items-center gap-3">
                            <input
                                type="file"
                                accept="video/mp4,video/webm"
                                multiple
                                onChange={(e) => videoForm.setData('videos', Array.from(e.target.files ?? []))}
                                className="text-xs text-neutral-600 file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
                            />
                            <Button
                                type="submit"
                                size="sm"
                                isLoading={videoForm.processing}
                                disabled={videoForm.data.videos.length === 0}
                            >
                                <Upload className="w-4 h-4 mr-1.5" />
                                Upload Video
                            </Button>
                        </form>
                    </div>

                    {initialVideos.length === 0 ? (
                        <p className="text-sm text-neutral-500 text-center py-8">
                            Belum ada video dalam album ini.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {initialVideos.map((video) => (
                                <div key={video.id} className="rounded-xl border border-neutral-200 overflow-hidden bg-neutral-50">
                                    <video
                                        src={video.url}
                                        controls
                                        preload="metadata"
                                        className="w-full h-48 bg-black object-contain"
                                    />
                                    <div className="p-3 flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="text-xs font-medium text-neutral-800 truncate">{video.name}</p>
                                            <p className="text-[11px] text-neutral-500">{video.size}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setDeleteVideoId(video.id)}
                                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Hapus Video"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <ConfirmDialog
                isOpen={!!deleteId}
                onClose={() => setDeleteId(null)}
                onConfirm={handleDelete}
                title="Hapus Foto"
                message="Apakah Anda yakin ingin menghapus foto terpilih? Tindakan ini tidak dapat dibatalkan."
                variant="danger"
                confirmLabel="Hapus"
            />
            <ConfirmDialog
                isOpen={!!deleteVideoId}
                onClose={() => setDeleteVideoId(null)}
                onConfirm={handleDeleteVideo}
                title="Hapus Video"
                message="Apakah Anda yakin ingin menghapus video terpilih? Tindakan ini tidak dapat dibatalkan."
                variant="danger"
                confirmLabel="Hapus"
            />
            <ImageCropper
                isOpen={cropItem !== null}
                src={cropItem?.source ?? null}
                fileName={cropItem?.file.name ?? 'foto'}
                defaultAspect="asli"
                maxOutputWidth={2560}
                recommendedWidth={1200}
                maxBytes={MAX_MB * 1024 * 1024}
                onCancel={() => setCropId(null)}
                onApply={handleCropApply}
            />
        </AdminLayout>
    );
}
