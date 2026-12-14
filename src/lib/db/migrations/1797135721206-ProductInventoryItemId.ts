import type { MigrationInterface, QueryRunner } from "typeorm";

export class ProductInventoryItemId1797135721206 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "products" ADD "shopify_inventory_item_id" bigint`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "products" DROP COLUMN "shopify_inventory_item_id"`,
    );
  }
}
