<?php
namespace Database\Seeders;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Database\Seeders\RoleSeeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
       $this->call(RoleSeeder::class);
       User::create([
        'name' => 'Budi',
        'username' => 'budistwn15',
        'email' => 'budi@plannify.test',
        'password' => bcrypt('password'),
       ])->assignRole('admin');
    }
}
