<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;

    protected $fillable = [
        'name', 'email', 'password', 'role', 'avatar'
    ];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
    ];

    public function tickets() {
        return $this->hasMany(Ticket::class);
    }

    public function assignedTickets() {
        return $this->hasMany(Ticket::class, 'technicien_id');
    }

    public function isAdmin() { return $this->role === 'admin'; }
    public function isTechnicien() { return $this->role === 'technicien'; }
    public function isEmploye() { return $this->role === 'employe'; }
}