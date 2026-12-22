<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateLoansMigration extends Migration
{
    private $table = 'loans';

    public function up()
    {
        $fields = [
            "id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
                "auto_increment"    => true,
            ],
            "fk_user_id" => [
                "type"              => 'INT',
                "constraint"        => 11,
                "unsigned"          => true,
                "null"              => false,
            ],
            "fk_asset_id" => [
                "type"              => 'INT',
                "constraint"        => 8,
                "unsigned"          => true,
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
            "created_at" => [
                "type"              => 'DATETIME',
                "null"              => false,
                "default"           => new RawSql('CURRENT_TIMESTAMP'),
            ],
        ];
        $this->forge->addPrimaryKey('id');
        $this->forge->addForeignKey(
            'fk_user_id',
            'users',
            'id',
            'CASCADE',
            'CASCADE'
        );
        $this->forge->addForeignKey(
            'fk_asset_id',
            'assets',
            'id',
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
