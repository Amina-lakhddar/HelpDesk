<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = [
        'title', 'description', 'priority', 'status',
        'user_id', 'technicien_id', 'category_id', 'resolved_at'
    ];

    protected $casts = [
        'resolved_at' => 'datetime',
    ];

    public function user() {
        return $this->belongsTo(User::class);
    }

    public function technicien() {
        return $this->belongsTo(User::class, 'technicien_id');
    }

    public function category() {
        return $this->belongsTo(Category::class);
    }

    public function comments() {
        return $this->hasMany(Comment::class)->latest();
    }
}