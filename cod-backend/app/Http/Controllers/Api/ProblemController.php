<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Problem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProblemController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');
        $status = $request->input('status');
        $perPage = $request->input('per_page', 20);
        $page = $request->input('page', 1);

        // تجميع حسب الرقم
        $problems = Problem::select(
                'phone',
                DB::raw('COUNT(*) as count'),
                DB::raw('MAX(date) as last_date'),
                DB::raw('AVG(rating) as avg_rating'),
                DB::raw('SUM(rating_count) as total_ratings'),
                DB::raw('MIN(status) as status'),
                DB::raw('MAX(city) as city')
            )
            ->search($search)
            ->status($status)
            ->groupBy('phone')
            ->orderBy('count', 'DESC')
            ->paginate($perPage, ['*'], 'page', $page);

        return response()->json([
            'data' => $problems->items(),
            'meta' => [
                'current_page' => $problems->currentPage(),
                'last_page' => $problems->lastPage(),
                'total' => $problems->total(),
                'per_page' => $problems->perPage(),
            ]
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'phone' => 'required|string|max:15',
            'description' => 'required|string',
            'city' => 'required|string|max:100',
            'status' => 'sometimes|in:open,solved',
            'priority' => 'sometimes|in:low,medium,high',
        ]);

        $problem = Problem::create([
            ...$validated,
            'name' => $request->user()->name,
            'user_id' => $request->user()->id,
            'date' => now()->format('Y-m-d'),
            'status' => $validated['status'] ?? 'open',
            'rating' => 0,
            'rating_count' => 0
        ]);

        return response()->json([
            'message' => 'تم إضافة المشكل بنجاح',
            'data' => $problem
        ], 201);
    }

    public function show($phone)
    {
        $problems = Problem::where('phone', $phone)
            ->with('user:id,name')
            ->orderBy('created_at', 'DESC')
            ->get();

        $phoneInfo = [
            'phone' => $phone,
            'total_count' => $problems->count(),
            'unique_users' => $problems->pluck('user_id')->unique()->count(),
            'last_report' => $problems->first()->created_at ?? null,
            'cities' => $problems->pluck('city')->unique()->values(),
            'avg_rating' => $problems->avg('rating') ?? 0
        ];

        return response()->json([
            'phone_info' => $phoneInfo,
            'problems' => $problems
        ]);
    }

    public function updateRating(Request $request, $phone)
    {
        $request->validate([
            'rating' => 'required|integer|min:1|max:5'
        ]);

        $problem = Problem::where('phone', $phone)->first();

        if (!$problem) {
            return response()->json([
                'message' => 'الرقم غير موجود'
            ], 404);
        }

        $problem->updateRating($request->rating);

        return response()->json([
            'message' => 'تم تقييم الرقم بنجاح',
            'new_rating' => $problem->rating,
            'rating_count' => $problem->rating_count
        ]);
    }

    public function getStats()
    {
        $stats = [
            'total_problems' => Problem::count(),
            'total_phones' => Problem::distinct('phone')->count(),
            'solved_problems' => Problem::where('status', 'solved')->count(),
            'open_problems' => Problem::where('status', 'open')->count(),
            'high_risk' => Problem::where('rating', '<', 2.5)->count(),
            'cities' => Problem::select('city', DB::raw('COUNT(*) as count'))
                ->groupBy('city')
                ->orderBy('count', 'DESC')
                ->limit(10)
                ->get()
        ];

        return response()->json($stats);
    }
}