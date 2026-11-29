<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->category = Category::create(['name' => 'Ferretería', 'slug' => 'herramientas']);
        $this->brand = Brand::create(['name' => 'Rotoplas', 'slug' => 'rotoplas']);
        $this->admin = User::create([
            'name' => 'Administrador',
            'email' => 'admin@scaleh.local',
            'password' => bcrypt('password'),
            'is_admin' => true,
        ]);
        $this->token = $this->admin->createToken('test')->plainTextToken;
    }

    public function test_guest_cannot_create_product(): void
    {
        $this->postJson('/api/products', [
            'name' => 'Martillo', 'slug' => 'martillo', 'price' => 100,
            'stock' => 5, 'category_id' => $this->category->id, 'brand_id' => $this->brand->id,
        ])->assertStatus(401);
    }

    public function test_admin_can_create_product(): void
    {
        $response = $this->withHeader('Authorization', 'Bearer '.$this->token)
            ->postJson('/api/products', [
                'name' => 'Martillo', 'slug' => 'martillo', 'price' => 100.00,
                'stock' => 5, 'category_id' => $this->category->id, 'brand_id' => $this->brand->id,
            ]);

        $response->assertStatus(201)->assertJson(['data' => ['name' => 'Martillo']]);
        $this->assertDatabaseHas('products', ['slug' => 'martillo']);
    }

    public function test_duplicate_slug_is_rejected(): void
    {
        $this->withHeader('Authorization', 'Bearer '.$this->token)
            ->postJson('/api/products', [
                'name' => 'Martillo', 'slug' => 'martillo', 'price' => 100,
                'stock' => 5, 'category_id' => $this->category->id, 'brand_id' => $this->brand->id,
            ]);

        $this->withHeader('Authorization', 'Bearer '.$this->token)
            ->postJson('/api/products', [
                'name' => 'Martillo 2', 'slug' => 'martillo', 'price' => 120,
                'stock' => 3, 'category_id' => $this->category->id, 'brand_id' => $this->brand->id,
            ])->assertStatus(422);
    }

    public function test_admin_can_update_and_delete_product(): void
    {
        $product = $this->withHeader('Authorization', 'Bearer '.$this->token)
            ->postJson('/api/products', [
                'name' => 'Taladro', 'slug' => 'taladro', 'price' => 500,
                'stock' => 2, 'category_id' => $this->category->id, 'brand_id' => $this->brand->id,
            ])->json('data.id');

        $this->withHeader('Authorization', 'Bearer '.$this->token)
            ->putJson('/api/products/'.$product, ['stock' => 1])
            ->assertStatus(200)
            ->assertJson(['data' => ['stock' => 1]]);

        $this->withHeader('Authorization', 'Bearer '.$this->token)
            ->deleteJson('/api/products/'.$product)
            ->assertStatus(200);

        $this->assertDatabaseMissing('products', ['id' => $product]);
    }

    public function test_public_can_list_products(): void
    {
        $this->withHeader('Authorization', 'Bearer '.$this->token)
            ->postJson('/api/products', [
                'name' => 'Llave', 'slug' => 'llave', 'price' => 80,
                'stock' => 10, 'category_id' => $this->category->id, 'brand_id' => $this->brand->id,
            ]);

        $this->getJson('/api/products')->assertStatus(200)
            ->assertJsonStructure(['data', 'meta', 'links']);
    }

    public function test_public_can_list_categories_and_brands_without_token(): void
    {
        $this->getJson('/api/categories')->assertStatus(200)
            ->assertJsonStructure(['data' => [['id', 'name', 'slug']]]);
        $this->getJson('/api/brands')->assertStatus(200)
            ->assertJsonStructure(['data' => [['id', 'name', 'slug']]]);
    }
}
