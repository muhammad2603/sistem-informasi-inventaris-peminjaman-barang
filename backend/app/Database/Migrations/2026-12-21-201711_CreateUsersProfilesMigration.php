<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateUsersProfilesMigration extends Migration
{
    private $table = 'users_profiles';

    public function up()
    {
        $fields = [
            "fk_user_id" => [
                "type"              => 'INT',
                "constraint"        => 11,
                "unsigned"          => true,
                "null"              => false,
            ],
            "fullname" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "division" => [
                "type"              => 'VARCHAR',
                "constraint"        => 100,
                "null"              => false,
            ],
            "profile_image" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => true,
                "default"           => null,
            ],
            "letters_name" => [
                "type"              => 'VARCHAR',
                "constraint"        => 2,
                "null"              => false,
            ]
        ];
        $this->forge->addPrimaryKey('fk_user_id', 'pk_user_id');
        $this->forge->addForeignKey(
            'fk_user_id',
            'users',
            'id',
            'CASCADE',
            'CASCADE',
            'fk_users_user_id'
        );
        $this->forge->addField($fields);
        $this->forge->createTable($this->table);
    }

    public function down()
    {
        $this->forge->dropTable($this->table, true);
    }
}
