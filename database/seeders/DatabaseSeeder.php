<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Product;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Administrador',
            'email' => 'admin@scaleh.local',
            'password' => bcrypt('password'),
            'is_admin' => true,
        ]);

        $cats = [
            'Ferretería' => 'herramientas',
            'Fontanería' => 'fontaneria',
            'Electricidad' => 'electricidad',
            'Jardín' => 'jardin',
            'Pintura' => 'pintura',
        ];
        $categoryIds = [];
        foreach ($cats as $name => $slug) {
            $categoryIds[$slug] = Category::create([
                'name' => $name,
                'slug' => $slug,
                'description' => 'Productos de '.$name,
            ])->id;
        }

        $brands = ['Rotoplas', 'Bosch', 'Stanley', 'Ternova', 'General'];
        $brandIds = [];
        foreach ($brands as $brand) {
            $brandIds[$brand] = Brand::create([
                'name' => $brand,
                'slug' => Str::slug($brand),
            ])->id;
        }

        $products = [
            ['Llave ajustable 10"', 'llave-ajustable-10', 'Llave ajustable de cromo vanadio.', 12500, 40, 'herramientas', 'Stanley'],
            ['Tubería PVC 1/2"', 'tuberia-pvc-1-2', 'Tubería PVC para fontanería.', 4500, 120, 'fontaneria', 'General'],
            ['Interruptor simple', 'interruptor-simple', 'Interruptor de luz 10A.', 8500, 60, 'electricidad', 'Ternova'],
            ['Manguera de jardín 15m', 'manguera-jardin-15m', 'Manguera reforzada de 15 metros.', 18500, 25, 'jardin', 'Rotoplas'],
            ['Pintura acrílica blanca 4L', 'pintura-acrilica-blanca-4l', 'Pintura acrílica para interiores.', 34500, 30, 'pintura', 'General'],
            ['Taladro percutor 650W', 'taladro-percutor-650w', 'Taladro percutor con mandril de 13mm.', 49500, 15, 'herramientas', 'Bosch'],
            ['Caja de herramientas', 'caja-herramientas', 'Caja metálica con organizador.', 27500, 18, 'herramientas', 'Stanley'],
        ];

        foreach ($products as [$name, $slug, $desc, $price, $stock, $catSlug, $brand]) {
            Product::create([
                'name' => $name,
                'slug' => $slug,
                'description' => $desc,
                'price' => $price,
                'stock' => $stock,
                'category_id' => $categoryIds[$catSlug],
                'brand_id' => $brandIds[$brand],
                'is_active' => true,
            ]);
        }
    }
}
