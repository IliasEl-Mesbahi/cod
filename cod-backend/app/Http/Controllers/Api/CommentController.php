<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use App\Models\Problem;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'phone' => 'required|string',
            'content' => 'required|string',
            'status' => 'required|in:open,solved'
        ]);

        // البحث أو إنشاء مشكلة
        $problem = Problem::firstOrCreate(
            ['phone' => $validated['phone']],
            [
                'description' => substr($validated['content'], 0, 100),
                'name' => $request->user()->name,
                'user_id' => $request->user()->id,
                'city' => 'غير محدد',
                'date' => now(),
                'status' => $validated['status']
            ]
        );

        // إضافة التعليق
        $comment = Comment::create([
            'problem_id' => $problem->id,
            'user_id' => $request->user()->id,
            'content' => $validated['content'],
            'status' => $validated['status']
        ]);

        // تحديث حالة المشكلة
        $problem->update(['status' => $validated['status']]);

        return response()->json([
            'message' => 'تم إضافة التعليق بنجاح',
            'data' => $comment
        ], 201);
    }

    public function getByPhone($phone)
    {
        $problem = Problem::where('phone', $phone)->first();

        if (!$problem) {
            return response()->json([
                'message' => 'لا توجد مشاكل لهذا الرقم'
            ], 404);
        }

        $comments = Comment::where('problem_id', $problem->id)
            ->with('user:id,name')
            ->orderBy('created_at', 'DESC')
            ->get();

        return response()->json([
            'problem' => $problem,
            'comments' => $comments
        ]);
    }
}