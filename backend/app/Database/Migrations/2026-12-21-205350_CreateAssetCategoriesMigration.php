<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;

class CreateAssetCategoriesMigration extends Migration
{
    private $table = 'asset_categories';

    public function up()
    {
        $fields = [
            "id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
                "auto_increment"         => true,
            ],
            "label" => [
                "type"              => 'VARCHAR',
                "constraint"        => 100,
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
