import { BaseEntity } from "src/common/base/base.entity";
import { Brand } from "src/modules/brand/entities/brand.entity";
import { Category } from "src/modules/categories/entities/category.entity";
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { ProductImage } from "./product-image.entity";
import { ProductVariant } from "./product-variant.entity";

@Entity('products')
export class Product extends BaseEntity {
  @Column({ nullable: false, length: 255 })
  name: string

  @Column({ type: "text" })
  description: string

  @Column({ length: 50, default: "active" })
  status: 'inactive' | 'active' | 'archived'

  @ManyToOne(() => Brand, b => b.products, { nullable: false })
  @JoinColumn({ name: 'brand_id' })
  brand?: Brand;

  @ManyToOne(() => Category, b => b.products, { nullable: false })
  @JoinColumn({ name: 'category_id' })
  category?: Category;

  @OneToMany(() => ProductVariant, v => v.product) variants: ProductVariant[];
  @OneToMany(() => ProductImage, i => i.product) images: ProductImage[];

}

