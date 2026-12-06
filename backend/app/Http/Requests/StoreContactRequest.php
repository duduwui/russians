<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'service' => ['required', 'string', 'in:websites,systems,bots,design,academic,idea'],
            'details' => ['required', 'string', 'min:10', 'max:4000'],
        ];
    }
}
