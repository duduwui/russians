<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactRequest;
use App\Models\ContactInquiry;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request): JsonResponse
    {
        $inquiry = ContactInquiry::create([
            ...$request->validated(),
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'id' => $inquiry->id,
            'message' => "Thanks, {$inquiry->name}. Your project brief has been received — Spacestack will reply within 1 business day.",
        ], 201);
    }
}
