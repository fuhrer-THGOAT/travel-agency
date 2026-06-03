<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Resources\UserResource;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    /**
     * List all users (admin only).
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $users = User::with('roles')->orderBy('created_at', 'desc')->get();

        return UserResource::collection($users);
    }

    /**
     * Create a new user (admin only).
     */
    public function store(StoreUserRequest $request): JsonResource
    {
        $user = User::create([
            'name'     => $request->validated('name'),
            'email'    => $request->validated('email'),
            'password' => Hash::make($request->validated('password')),
        ]);

        if ($request->safe()->has('role')) {
            $role = Role::whereName($request->validated('role'))->first();
            $user->roles()->attach($role);
        }

        return UserResource::make($user)->additional(
            ['message' => 'User created successfully.']
        );
    }

    /**
     * Delete a user (admin only). Prevents self-deletion.
     */
    public function destroy(Request $request, User $user): JsonResponse
    {
        if ($request->user()->id === $user->id) {
            return response()->json(['message' => 'Vous ne pouvez pas supprimer votre propre compte.'], 422);
        }

        $user->roles()->detach();
        $user->tokens()->delete();
        $user->delete();

        return response()->json(['message' => 'Utilisateur supprimé avec succès.'], 200);
    }
}
