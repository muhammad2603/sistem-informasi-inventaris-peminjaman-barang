<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateHistoriesLoansMigration extends Migration
{
    private $table = 'histories_loans';

    public function up()
    {
        $fields = [
            "id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
                "auto_increment"    => true,
            ],
            "borrower_id" => [
                "type"              => 'VARCHAR',
                "constraint"        => 16,
                "unique"            => true,
                "null"              => false,
            ],
            "borrower_name" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "borrower_division" => [
                "type"              => 'VARCHAR',
                "constraint"        => 100,
                "null"              => false,
            ],
            "asset_name" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "required_as" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "quantity" => [
                "type"              => 'INT',
                "constraint"        => 3,
                "unsigned"          => true,
                "null"              => false,
            ],
            'CONSTRAINT chk_quantity CHECK (quantity > 0)',
            "loan_date" => [
                "type"              => 'DATETIME',
                "null"              => false,
            ],
            "return_date" => [
                "type"              => 'DATETIME',
                "null"              => false,
            ],
            "status" => [
                "type"              => 'ENUM',
                "constraint"        => ['accepted', 'rejected'],
                "null"              => false,
            ],
            "approved_by" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "rejected_note" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => true,
            ],
            "returned_at" => [
                "type"              => 'DATETIME',
                "null"              => true,
                "default"           => null,
            ],
            "created_at" => [
                "type"              => 'DATETIME',
                "null"              => false,
                "default"           => new RawSql('CURRENT_TIMESTAMP'),
            ],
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
