import { BaseEntity } from "src/common/base/base.entity";
import { Product } from "src/modules/products/entities/product.entity";
import { Column, Entity, ManyToOne, OneToMany } from "typeorm";

@Entity('categories')
export class Category extends BaseEntity {
  @Column({ length: 250, nullable: false })
  name: string

  @OneToMany(() => Product, p => p.category)
  products: Product[]

  @Column()
  parent_id: number

  @ManyToOne(() => Category, c => c.children, { nullable: true })
  parent?: Category;

  @OneToMany(() => Category, c => c.parent) children: Category[];
}