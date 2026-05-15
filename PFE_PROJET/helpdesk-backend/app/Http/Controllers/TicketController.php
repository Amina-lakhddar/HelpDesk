<?php
namespace App\Http\Controllers;

use App\Models\Ticket;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function index(Request $request)
    {
        $user  = $request->user();
        $query = Ticket::with(['user', 'technicien', 'category', 'comments']);

        if ($user->isEmploye()) {
            $query->where('user_id', $user->id);
        } elseif ($user->isTechnicien()) {
            $query->where('technicien_id', $user->id);
        }

        if ($request->status)   $query->where('status', $request->status);
        if ($request->priority) $query->where('priority', $request->priority);

        return response()->json($query->latest()->paginate(15));
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'priority'    => 'in:low,medium,high,critical',
            'category_id' => 'nullable|exists:categories,id',
        ]);

        $ticket = Ticket::create([
            ...$request->only('title','description','priority','category_id'),
            'user_id' => $request->user()->id,
            'status'  => 'open',
        ]);

        return response()->json($ticket->load('user','category'), 201);
    }

    public function show($id)
    {
        $ticket = Ticket::with(['user','technicien','category','comments.user'])
                        ->findOrFail($id);
        return response()->json($ticket);
    }

    public function update(Request $request, $id)
    {
        $ticket = Ticket::findOrFail($id);
        $user   = $request->user();

        if ($user->isEmploye() && $ticket->user_id !== $user->id) {
            return response()->json(['error' => 'Non autorisé'], 403);
        }

        $request->validate([
            'status'        => 'in:open,en_cours,resolu,ferme',
            'priority'      => 'in:low,medium,high,critical',
            'technicien_id' => 'nullable|exists:users,id',
        ]);

        if ($request->status === 'resolu') {
            $ticket->resolved_at = now();
        }

        $ticket->update($request->only(
            'title','description','priority','status','technicien_id','category_id'
        ));

        return response()->json($ticket->fresh()->load('user','technicien','category'));
    }

    public function destroy($id)
    {
        $ticket = Ticket::findOrFail($id);
        $ticket->delete();
        return response()->json(['message' => 'Ticket supprimé']);
    }
}