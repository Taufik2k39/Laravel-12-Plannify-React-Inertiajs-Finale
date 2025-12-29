<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use App\Enums\WorkspaceVisibility;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
class Workspace extends Model
{
    use HasFactory;
    protected $fillable = [
        'user_id',
        'name',
        'slug',
        'cover',
        'logo',
        'visibility'
    ];
    protected function casts(): array
    {
        return [
            'visibility' => WorkspaceVisibility::class,
        ];
    }
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    public function cards(): HasMany
    {
        return $this->hasMany(Card::class);
    }
    public function members(): MorphMany
    {
        return $this->morphMany(Member::class, 'memberable');
    }
}
