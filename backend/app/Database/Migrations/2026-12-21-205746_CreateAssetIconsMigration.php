<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateAssetIconsMigration extends Migration
{
    private $table = 'asset_icons';

    public function up()
    {
        $fields = [
            "id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
                "auto_increment"         => true,
            ],
            "name" => [
                "type"              => 'VARCHAR',
                "constraint"        => 30,
                "unique"            => true,
                "null"              => false,
            ]
        ];
        $this->forge->addPrimaryKey('id');
        $this->forge->addField($fields);
        $this->forge->createTable($this->table);
    }

    public function down()
    {
        $this->forge->dropTable($this->table, true);
    }
}
