<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Notification;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $q = Notification::where('user_id', $request->user()->id);
        if ($request->has('is_read')) $q->where('is_read', (bool)$request->is_read);
        return response()->json($q->orderBy('created_at','desc')->paginate(30));
    }

    public function markRead($id)
    {
        $n = Notification::where('user_id', auth()->id())->findOrFail($id);
        $n->update(['is_read'=>true]);
        return response()->json($n);
    }

    public function destroy($id)
    {
        $n = Notification::where('user_id', auth()->id())->findOrFail($id);
        $n->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
