<?php


namespace App\Models;


use App\Models\Comment;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Problem extends Model
{
    use HasFactory;

    protected $fillable = [
        'phone',
        'description',
        'name',
        'status',
        'rating',
        'rating_count',
        'city',
        'date',
        'user_id'
    ];

    protected $casts = [
        'date' => 'date',
        'rating' => 'decimal:2',
        'rating_count' => 'integer'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function comments()
    {
        return $this->hasMany(Comment::class);
    }

    // دالة تحديث التقييم
    public function updateRating($newRating)
    {
        $oldRating = $this->rating ?? 0;
        $oldCount = $this->rating_count ?? 0;
        
        $newAvg = (($oldRating * $oldCount) + $newRating) / ($oldCount + 1);
        
        $this->update([
            'rating' => round($newAvg, 2),
            'rating_count' => $oldCount + 1
        ]);
    }
    
    // Scope للبحث
    public function scopeSearch($query, $search)
    {
        return $query->where('phone', 'LIKE', "%{$search}%")
                    ->orWhere('description', 'LIKE', "%{$search}%")
                    ->orWhere('city', 'LIKE', "%{$search}%")
                    ->orWhere('name', 'LIKE', "%{$search}%");
    }
    
    // Scope للحالة
    public function scopeStatus($query, $status)
    {
        if ($status) {
            return $query->where('status', $status);
        }
        return $query;
    }
}