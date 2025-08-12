import { MigrationInterface, QueryRunner } from "typeorm";

export class Hoangganh1754979625094 implements MigrationInterface {
    name = 'Hoangganh1754979625094'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`roles\` \`roles\` text NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`users\` CHANGE \`roles\` \`roles\` text NULL DEFAULT 'NULL'`);
    }

}
