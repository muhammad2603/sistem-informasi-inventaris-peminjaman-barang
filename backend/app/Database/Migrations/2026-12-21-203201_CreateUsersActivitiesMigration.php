<?php

namespace App\Database\Migrations;

use CodeIgniter\Database\Migration;
use CodeIgniter\Database\RawSql;

class CreateUsersActivitiesMigration extends Migration
{
    private $table = 'users_activities';

    public function up()
    {
        $fields = [
            "ref_username" => [
                "type"              => 'VARCHAR',
                "constraint"        => 30,
                "null"              => false,
            ],
            "ref_table" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "ref_value" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "action" => [
                "type"              => 'VARCHAR',
                "constraint"        => 255,
                "null"              => false,
            ],
            "recorded_at" => [
                "type"              => 'DATETIME',
                "null"              => false,
                "default"           => new RawSql('CURRENT_TIMESTAMP'),
            ]
        ];
        $this->forge->addField($fields);
        $this->forge->createTable($this->table);
    }

    public function down()
    {
        $this->forge->dropTable($this->table, true);
    }
}
