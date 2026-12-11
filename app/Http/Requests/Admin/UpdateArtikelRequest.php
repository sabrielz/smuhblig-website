<?php

namespace App\Http\Requests\Admin;

use App\Models\Article;
use App\Models\User;
use App\Support\ArticleWorkflow;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateArtikelRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var User|null $user */
        $user = $this->user();
        /** @var Article|null $artikel */
        $artikel = $this->route('artikel');

        return $user !== null && $artikel !== null && $user->can('update', $artikel);
    }

    /**
     * Rapikan tag sebelum validasi: buang "#", spasi berlebih, dan duplikat
     * (case-insensitive). Mendukung kiriman berupa string berpemisah koma.
     */
    protected function prepareForValidation(): void
    {
        if (! $this->has('tags')) {
            return;
        }

        $raw = $this->input('tags');
        $items = is_array($raw) ? $raw : preg_split('/[,;
]+/', (string) $raw);

        $tags = collect($items)
            ->filter(fn ($tag) => is_string($tag))
            ->map(fn (string $tag) => trim((string) preg_replace('/\s+/u', ' ', ltrim(trim($tag), '#'))))
            ->filter()
            ->unique(fn (string $tag) => mb_strtolower($tag))
            ->values()
            ->all();

        $this->merge(['tags' => $tags]);
    }

    public function rules(): array
    {
        /** @var User $user */
        $user = $this->user();
        /** @var Article|null $artikel */
        $artikel = $this->route('artikel');

        return [
            'category_id' => ['required', 'exists:categories,id'],
            'slug' => ['nullable', 'string', 'max:255', 'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/', Rule::unique('articles', 'slug')->ignore($this->route('artikel'))],
            'status' => ['required', Rule::in(ArticleWorkflow::allowedStatuses($user, $artikel))],
            'published_at' => ['nullable', 'date'],
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string'],
            'thumbnail' => [
                'nullable',
                'file',
                'mimes:jpg,jpeg,png,webp',
                'mimetypes:image/jpeg,image/png,image/webp',
                'max:2048',
            ], // max 2MB (optional on update)
            'thumbnail_alt' => ['required_with:thumbnail', 'nullable', 'string', 'max:150'],
            'video' => [
                'nullable',
                'file',
                'mimes:mp4,webm',
                'mimetypes:video/mp4,video/webm',
                'max:51200',
            ],
            'video_thumbnail' => [
                'nullable',
                'file',
                'mimes:jpg,jpeg,png,webp',
                'mimetypes:image/jpeg,image/png,image/webp',
                'max:2048',
            ],
            'remove_video' => ['nullable', 'boolean'],

            // Translations (ID) - Wajib
            'title_id' => ['required', 'string', 'max:500'],
            'excerpt_id' => ['nullable', 'string'],
            'content_id' => ['required', 'string'],

            // Translations (EN) - Opsional
            'title_en' => ['nullable', 'string', 'max:500'],
            'excerpt_en' => ['nullable', 'string'],
            'content_en' => ['nullable', 'string', 'required_with:title_en'],

            // Tags (Maksimal 10 tag, setiap tag max 40 karakter)
            'tags' => ['nullable', 'array', 'max:10'],
            'tags.*' => ['string', 'max:40'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'slug.regex' => 'Slug hanya boleh huruf kecil, angka, dan tanda hubung.',
            'slug.unique' => 'Slug sudah dipakai artikel lain.',
        ];
    }
}
