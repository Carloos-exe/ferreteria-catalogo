<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        User::create([
            'name' => 'Administrador',
            'email' => 'admin@scaleh.local',
            'password' => bcrypt('password'),
            'is_admin' => true,
        ]);
    }

    public function test_admin_can_login_and_receive_token(): void
    {
        $response = $this->postJson('/api/auth/login', [
            'email' => 'admin@scaleh.local',
            'password' => 'password',
        ]);

        $response->assertStatus(200)
            ->assertJsonStructure(['user' => ['id', 'name', 'email', 'is_admin'], 'token']);
    }

    public function test_invalid_credentials_return_422(): void
    {
        $this->postJson('/api/auth/login', [
            'email' => 'admin@scaleh.local',
            'password' => 'wrong',
        ])->assertStatus(422);
    }

    public function test_non_admin_cannot_login(): void
    {
        User::create([
            'name' => 'Cliente',
            'email' => 'cliente@test.local',
            'password' => bcrypt('password'),
            'is_admin' => false,
        ]);

        $this->postJson('/api/auth/login', [
            'email' => 'cliente@test.local',
            'password' => 'password',
        ])->assertStatus(422);
    }

    public function test_authenticated_user_can_read_me(): void
    {
        $user = User::where('email', 'admin@scaleh.local')->first();
        $token = $user->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', 'Bearer '.$token)
            ->getJson('/api/auth/me')
            ->assertStatus(200)
            ->assertJson(['email' => 'admin@scaleh.local']);
    }

    public function test_me_without_token_is_unauthorized(): void
    {
        $this->getJson('/api/auth/me')->assertStatus(401);
    }

    public function test_logout_returns_success(): void
    {
        $user = User::where('email', 'admin@scaleh.local')->first();
        $token = $user->createToken('test')->plainTextToken;

        $this->withHeader('Authorization', 'Bearer '.$token)
            ->postJson('/api/auth/logout')
            ->assertStatus(200);
    }
}
