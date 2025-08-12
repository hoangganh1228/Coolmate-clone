// src/modules/products/product-image.entity.ts
import { Column, Entity, ManyToOne } from 'typeorm';
import { Product } from './product.entity';
import { ProductVariant } from './product-variant.entity';
import { BaseEntity } from 'src/common/base/base.entity';

@Entity('product_images')
export class ProductImage extends BaseEntity {
  @ManyToOne(() => Product, p => p.images, { onDelete: 'CASCADE' })
  product: Product;

  @ManyToOne(() => ProductVariant, v => v.images, { nullable: true, onDelete: 'CASCADE' })
  variant?: ProductVariant;                      // null = ảnh chung sản phẩm

  @Column()
  imageUrl: string;

  @Column({ length: 255, nullable: true })
  altText?: string;

  @Column({ type: 'int', default: 0 }) s
  ortOrder: number;

  @Column({ type: 'boolean', default: false })
  isPrimary: boolean;
}
