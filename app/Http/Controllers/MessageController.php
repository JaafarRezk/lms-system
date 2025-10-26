<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Message;

class MessageController extends Controller
{
    public function index(Request $request)
    {
        $q = Message::with(['sender','receiver']);

        if ($request->has('sender_id')) $q->where('sender_id', $request->sender_id);
        if ($request->has('receiver_id')) $q->where('receiver_id', $request->receiver_id);
        if ($request->has('thread_id')) $q->where('thread_id', $request->thread_id);

        return response()->json($q->orderBy('created_at','desc')->paginate(25));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'receiver_id'=>'required|exists:users,id',
            'subject'=>'nullable|string',
            'content'=>'required|string',
            'attachment_url'=>'nullable|url',
            'thread_id'=>'nullable|string',
        ]);

        $message = Message::create(array_merge($data, ['sender_id'=>$request->user()->id]));
        // push notification optionally
        return response()->json($message, 201);
    }

    public function show($id)
    {
        $message = Message::with(['sender','receiver'])->findOrFail($id);
        return response()->json($message);
    }

    public function update(Request $request, $id)
    {
        $m = Message::findOrFail($id);
        $data = $request->validate(['is_read'=>'nullable|boolean','content'=>'nullable|string']);
        $m->update($data);
        return response()->json($m);
    }

    public function destroy($id)
    {
        Message::findOrFail($id)->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
