<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateAssetsDamagedMigration extends Migration
{
    private $table = 'assets_damaged';

    public function up()
    {
        $fields = [
            "fk_borrower_id" => [
                "type"              => 'VARCHAR',
                "constraint"        => 16,
                "null"              => false,
            ],
            "note" => [
                "type"              => 'TEXT',
                "null"              => false,
            ],
            "repaired_at" => [
                "type"              => 'DATETIME',
                "null"              => true,
                "default"           => null,
            ],
            "has_been_repaired" => [
                "type"              => 'BOOLEAN',
                "null"              => false,
                "default"           => false,
            ],
            "created_at" => [
                "type"              => 'DATETIME',
                "default"           => new RawSql('CURRENT_TIMESTAMP'),
            ],
        ];
        $this->forge->addForeignKey(
            'fk_borrower_id',
            'histories_loans',
            'borrower_id',
            'CASCADE',
            'CASCADE'
        );
        $this->forge->addField($fields);
        $this->forge->createTable($this->table);
    }

    public function down()
    {
        $this->forge->dropTable($this->table, true);
    }
}
