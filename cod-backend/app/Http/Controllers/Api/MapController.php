<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Problem;
use Illuminate\Http\Request;

class MapController extends Controller
{
    public function getMapData()
    {
        $regions = [
            'الدار البيضاء' => ['x' => 65, 'y' => 120],
            'الرباط' => ['x' => 80, 'y' => 90],
            'مراكش' => ['x' => 75, 'y' => 180],
            'فاس' => ['x' => 120, 'y' => 110],
            'طنجة' => ['x' => 30, 'y' => 60],
            'أكادير' => ['x' => 50, 'y' => 220],
            'مكناس' => ['x' => 100, 'y' => 100],
            'وجدة' => ['x' => 160, 'y' => 80],
        ];

        $data = [];
        foreach ($regions as $city => $coords) {
            $problems = Problem::where('city', $city)->get();
            
            $risk = 'low';
            $count = $problems->count();
            
            if ($count > 10) $risk = 'high';
            elseif ($count > 5) $risk = 'medium';
            
            $avgRating = $problems->avg('rating') ?? 0;
            if ($avgRating < 2.0) $risk = 'high';
            
            $data[] = [
                'id' => array_search($city, array_keys($regions)) + 1,
                'name' => $city,
                'x' => $coords['x'],
                'y' => $coords['y'],
                'risk' => $risk,
                'problems' => $count,
                'phones' => $problems->pluck('phone')->unique()->values(),
                'description' => $this->getRegionDescription($city, $count, $risk),
                'avg_rating' => round($avgRating, 1)
            ];
        }

        return response()->json($data);
    }

    private function getRegionDescription($city, $count, $risk)
    {
        $descriptions = [
            'الدار البيضاء' => 'أعلى نسبة احتيال بسبب الكثافة السكانية',
            'الرباط' => 'نسبة متوسطة مع حوادث متفرقة',
            'مراكش' => 'كثافة سياحية تؤدي لزيادة الحوادث',
            'فاس' => 'منطقة متوسطة الخطورة',
            'طنجة' => 'مدينة حدودية - حوادث متوسطة',
            'أكادير' => 'منطقة هادئة - نسبة منخفضة',
            'مكناس' => 'نسبة احتيال منخفضة',
            'وجدة' => 'منطقة حدودية - متوسطة الخطورة',
        ];

        $riskText = [
            'high' => 'عالية',
            'medium' => 'متوسطة',
            'low' => 'منخفضة'
        ];

        return $descriptions[$city] . " ({$count} مشكلة - خطورة {$riskText[$risk]})";
    }
}