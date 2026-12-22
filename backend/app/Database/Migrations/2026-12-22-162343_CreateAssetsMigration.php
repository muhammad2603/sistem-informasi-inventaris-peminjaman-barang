<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateAssetsMigration extends Migration
{
    private $table = 'assets';

    public function up()
    {
        $fields = [
            "id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
                "auto_increment"         => true,
            ],
            "code" => [
                "type"              => 'VARCHAR',
                "constraint"        => 7,
                "unique"            => true,
                "null"              => false,
            ],
            "name" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "fk_category_id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
                "null"              => true,
            ],
            "total_stock" => [
                "type"              => 'INT',
                "constraint"        => 3,
                "unsigned"          => true,
                "null"              => false,
            ],
            "available_stock" => [
                "type"              => 'INT',
                "constraint"        => 3,
                "unsigned"          => true,
                "null"              => false,
            ],
            "initial_condition" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "initial_damaged" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "pickup_location" => [
                "type"              => 'VARCHAR',
                "constraint"        => 100,
                "null"              => false,
            ],
            "fk_icon_id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
                "null"              => true,
            ],
            "image" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => true,
            ],
            "created_at" => [
                "type"              => 'DATETIME',
                "default"           => new RawSql('CURRENT_TIMESTAMP'),
            ],
            "updated_at" => [
                "type"              => 'DATETIME',
                "null"              => true,
            ],
            "deleted_at" => [
                "type"              => 'DATETIME',
                "null"              => true,
                "default"           => null,
            ],
        ];
        $this->forge->addPrimaryKey('id');
        $this->forge->addForeignKey(
            'fk_category_id',
            'asset_categories',
            'id',
            'CASCADE',
            'SET NULL'
        );
        $this->forge->addForeignKey(
            'fk_icon_id',
            'asset_icons',
            'id',
            'CASCADE',
            'SET NULL'
        );
        $this->forge->addField($fields);
        $this->forge->createTable($this->table);
    }

    public function down()
    {
        $this->forge->dropTable($this->table, true);
    }
}
