<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Driver;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class DriverController extends Controller
{
    // Get all drivers
    public function index(Request $request)
    {
        $query = Driver::query();

        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('full_name', 'like', "%{$search}%")
                    ->orWhere('nic_number', 'like', "%{$search}%")
                    ->orWhere('licence_number', 'like', "%{$search}%")
                    ->orWhere('phone_number', 'like', "%{$search}%");
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        return response()->json([
            'success' => true,
            'drivers' => $query->latest()->get()
        ]);
    }

    // Add new driver
    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'nic_number' => 'required|string|max:20|unique:drivers,nic_number',
            'phone_number' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',

            'licence_number' => 'required|string|max:50|unique:drivers,licence_number',
            'licence_expiry_date' => 'required|date',
            'experience_years' => 'nullable|integer|min:0|max:80',

            'profile_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'licence_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',

            'status' => [
                'required',
                Rule::in(['available', 'assigned', 'inactive'])
            ],
        ]);

        if ($request->hasFile('profile_image')) {
            $validated['profile_image'] = $request
                ->file('profile_image')
                ->store('drivers/profiles', 'public');
        }

        if ($request->hasFile('licence_image')) {
            $validated['licence_image'] = $request
                ->file('licence_image')
                ->store('drivers/licences', 'public');
        }

        $driver = Driver::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Driver created successfully.',
            'driver' => $driver
        ], 201);
    }

    // Get single driver
    public function show(Driver $driver)
    {
        return response()->json([
            'success' => true,
            'driver' => $driver
        ]);
    }

    // Update driver
    public function update(Request $request, Driver $driver)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',

            'nic_number' => [
                'required',
                'string',
                'max:20',
                Rule::unique('drivers', 'nic_number')->ignore($driver->id)
            ],

            'phone_number' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string',

            'licence_number' => [
                'required',
                'string',
                'max:50',
                Rule::unique('drivers', 'licence_number')->ignore($driver->id)
            ],

            'licence_expiry_date' => 'required|date',
            'experience_years' => 'nullable|integer|min:0|max:80',

            'profile_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'licence_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:4096',

            'status' => [
                'required',
                Rule::in(['available', 'assigned', 'inactive'])
            ],
        ]);

        if ($request->hasFile('profile_image')) {
            if ($driver->profile_image) {
                Storage::disk('public')->delete($driver->profile_image);
            }

            $validated['profile_image'] = $request
                ->file('profile_image')
                ->store('drivers/profiles', 'public');
        }

        if ($request->hasFile('licence_image')) {
            if ($driver->licence_image) {
                Storage::disk('public')->delete($driver->licence_image);
            }

            $validated['licence_image'] = $request
                ->file('licence_image')
                ->store('drivers/licences', 'public');
        }

        $driver->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Driver updated successfully.',
            'driver' => $driver->fresh()
        ]);
    }

    // Delete driver
    public function destroy(Driver $driver)
    {
        if ($driver->status === 'assigned') {
            return response()->json([
                'success' => false,
                'message' => 'Cannot delete a driver who is currently assigned.'
            ], 422);
        }

        if ($driver->profile_image) {
            Storage::disk('public')->delete($driver->profile_image);
        }

        if ($driver->licence_image) {
            Storage::disk('public')->delete($driver->licence_image);
        }

        $driver->delete();

        return response()->json([
            'success' => true,
            'message' => 'Driver deleted successfully.'
        ]);
    }
}
