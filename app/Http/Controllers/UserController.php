<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Teacher;
use App\Models\Student;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index(Request $request)
    {
        // search, sort, pagination
        $query = User::query();

        if ($search = $request->query('q')) {
            $query->where(function($q) use ($search) {
                $q->where('name', 'like', "%$search%")
                  ->orWhere('email', 'like', "%$search%");
            });
        }

        if ($role = $request->query('role')) {
            $query->where('role', $role);
        }

        $users = $query->orderBy($request->query('sort','created_at'), $request->query('direction','desc'))
                       ->paginate($request->query('per_page', 15));

        return response()->json($users);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name'=>'required|string',
            'email'=>'required|email|unique:users',
            'password'=>'required|min:6',
            'role'=>['required', Rule::in(['admin','teacher','student'])],
        ]);

        $data['password'] = Hash::make($data['password']);
        $user = User::create($data);

        // create related profile for teacher/student if needed
        if ($user->role === 'teacher') {
            Teacher::create(['user_id'=>$user->id, 'full_name'=>$user->name, 'email'=>$user->email]);
        } elseif ($user->role === 'student') {
            Student::create(['name'=>$user->name, 'email'=>$user->email]);
        }

        return response()->json($user, 201);
    }

    public function show($id)
    {
        $user = User::with(['teacher','notifications','sentMessages'])->findOrFail($id);
        return response()->json($user);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);
        $data = $request->validate([
            'name'=>'sometimes|string',
            'email'=>['sometimes','email', Rule::unique('users')->ignore($user->id)],
            'password'=>'sometimes|min:6',
            'role'=>['sometimes', Rule::in(['admin','teacher','student'])],
            'is_active'=>'sometimes|boolean'
        ]);

        if (!empty($data['password'])) $data['password'] = Hash::make($data['password']);
        $user->update($data);

        return response()->json($user);
    }

    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete(); // or soft-delete depending on migration
        return response()->json(['message'=>'Deleted']);
    }
}
