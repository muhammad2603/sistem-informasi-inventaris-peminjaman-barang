<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateNotificationsMigration extends Migration
{
    private $table = 'notifications';

    public function up()
    {
        $fields = [
            "type" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
                "default"           => 'Umum',
            ],
            "fk_by_user_id" => [
                "type"              => 'INT',
                "constraint"        => 11,
                "unsigned"          => true,
                "null"              => true,
            ],
            "ref_by_group" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => true,
            ],
            "title" => [
                "type"              => 'VARCHAR',
                "constraint"        => 50,
                "null"              => false,
            ],
            "message" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "is_read" => [
                "type"              => 'BOOLEAN',
                "null"              => false,
                "default"           => false,
            ],
            "created_at" => [
                "type"              => 'DATETIME',
                "default"           => new RawSql('CURRENT_TIMESTAMP'),
            ]
        ];
        $this->forge->addForeignKey(
            'fk_by_user_id',
            'users',
            'id',
            'CASCADE',
            'SET NULL',
            'fk_by_user_id_users_id'
        );
        $this->forge->addField($fields);
        $this->forge->createTable($this->table);
    }

    public function down()
    {
        $this->forge->dropTable($this->table, true);
    }
}
