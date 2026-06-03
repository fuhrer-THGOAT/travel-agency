<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TourResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'start_date' => $this->start_date,
            'start_time' => $this->start_time,
            'end_date' => $this->end_date,
            'price' => number_format($this->price, 2),
            'capacity' => $this->capacity,
            'travelers_count' => $this->travelers_count ?? $this->travelers()->count(),
        ];
    }
}
