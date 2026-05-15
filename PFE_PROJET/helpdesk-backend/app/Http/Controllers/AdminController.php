<?php
namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Ticket;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function stats()
    {
        return response()->json([
            'total_tickets'     => Ticket::count(),
            'open'              => Ticket::where('status', 'open')->count(),
            'en_cours'          => Ticket::where('status', 'en_cours')->count(),
            'resolu'            => Ticket::where('status', 'resolu')->count(),
            'total_users'       => User::count(),
            'total_techniciens' => User::where('role', 'technicien')->count(),
        ]);
    }

    public function users()
    {
        return response()->json(User::all());
    }

    public function updateUserRole(Request $request, $id)
    {
        $user = User::findOrFail($id);
        $request->validate([
            'role' => 'required|in:admin,technicien,employe'
        ]);
        $user->update(['role' => $request->role]);
        return response()->json($user);
    }
}