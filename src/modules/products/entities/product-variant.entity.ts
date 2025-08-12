import { Column, Entity, Index, ManyToOne, OneToMany } from "typeorm";
import { Product } from "./product.entity";
import { VariantAttribute } from "./variant-attribute.entity";
import { ProductImage } from "./product-image.entity";
import { BaseEntity } from "src/common/base/base.entity";

@Entity('product_variants')
export class ProductVariant extends BaseEntity {
  @ManyToOne(() => Product, p => p.variants, { onDelete: 'CASCADE' })
  product: Product;

  @Index({ unique: true })
  @Column({ length: 100, nullable: true }) sku?: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  price: string;

  @Column({ type: 'int', default: 0 })
  stock_quantity: number;

  @Column({ length: 100, nullable: true })
  barcode?: string;

  @OneToMany(() => VariantAttribute, a => a.variant, { cascade: true })
  attributes: VariantAttribute[];

  @OneToMany(() => ProductImage, i => i.variant) images: ProductImage[];
}