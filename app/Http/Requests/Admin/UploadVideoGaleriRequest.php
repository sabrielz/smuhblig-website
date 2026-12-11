<?php

namespace App\Http\Requests\Admin;

use App\Models\Galeri;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UploadVideoGaleriRequest extends FormRequest
{
    public function authorize(): bool
    {
        /** @var Galeri|null $galeri */
        $galeri = $this->route('galeri');

        return $galeri !== null && ($this->user()?->can('update', $galeri) ?? false);
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'videos' => ['required', 'array', 'max:10'],
            'videos.*' => [
                'required',
                'file',
                'mimes:mp4,webm',
                'mimetypes:video/mp4,video/webm',
                'max:51200', // 50MB max
            ],
        ];
    }
}
