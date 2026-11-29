<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CustomerTest extends TestCase
{
    use RefreshDatabase;

    public function test_customer_can_register(): void
    {
        $response = $this->postJson('/api/customers', [
            'first_name' => 'Juan',
            'last_name' => 'Pérez',
            'email' => 'juan@test.local',
            'phone' => '5551234',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $response->assertStatus(201)
            ->assertJson(['message' => 'Registro exitoso.']);
        $this->assertDatabaseHas('customers', ['email' => 'juan@test.local']);
    }

    public function test_duplicate_email_is_rejected(): void
    {
        $this->postJson('/api/customers', [
            'first_name' => 'Juan',
            'last_name' => 'Pérez',
            'email' => 'juan@test.local',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);

        $this->postJson('/api/customers', [
            'first_name' => 'Otro',
            'last_name' => 'Usuario',
            'email' => 'juan@test.local',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ])->assertStatus(422);
    }

    public function test_missing_required_fields_return_422(): void
    {
        $this->postJson('/api/customers', [])->assertStatus(422);
    }

    public function test_password_too_short_is_rejected(): void
    {
        $this->postJson('/api/customers', [
            'first_name' => 'Juan',
            'last_name' => 'Pérez',
            'email' => 'juan2@test.local',
            'password' => '123',
            'password_confirmation' => '123',
        ])->assertStatus(422);
    }
}
