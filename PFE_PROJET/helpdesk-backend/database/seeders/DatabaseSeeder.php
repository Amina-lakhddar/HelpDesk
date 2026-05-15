<?php
namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\Ticket;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Users
        $admin = User::create([
            'name'     => 'Admin Helpdesk',
            'email'    => 'admin@helpdesk.com',
            'password' => Hash::make('password'),
            'role'     => 'admin',
        ]);

        $tech = User::create([
            'name'     => 'Mohamed Technicien',
            'email'    => 'tech@helpdesk.com',
            'password' => Hash::make('password'),
            'role'     => 'technicien',
        ]);

        $employe = User::create([
            'name'     => 'Youssef Employe',
            'email'    => 'employe@helpdesk.com',
            'password' => Hash::make('password'),
            'role'     => 'employe',
        ]);

        // Categories
        $categories = ['Réseau', 'Matériel', 'Logiciel', 'Accès', 'Autre'];
        foreach ($categories as $cat) {
            Category::create(['name' => $cat]);
        }

        // Ticket de test
        Ticket::create([
            'title'       => 'Internet ne fonctionne pas',
            'description' => 'Pas de connexion internet depuis ce matin',
            'priority'    => 'high',
            'status'      => 'open',
            'user_id'     => $employe->id,
            'category_id' => 1,
        ]);
    }
}