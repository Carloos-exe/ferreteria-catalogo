<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\CustomerResource;
use App\Models\Customer;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        return CustomerResource::collection(
            Customer::orderBy('created_at', 'desc')->paginate(15)->withQueryString()
        );
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'email' => 'required|email|max:255|unique:customers',
            'phone' => 'nullable|string|max:50',
            'password' => 'required|string|min:6|confirmed',
        ]);

        $data['password'] = bcrypt($data['password']);

        $customer = Customer::create($data);

        return response()->json([
            'message' => 'Registro exitoso.',
            'customer' => [
                'id' => $customer->id,
                'name' => $customer->fullName(),
                'email' => $customer->email,
            ],
        ], 201);
    }
}
