import { Product } from "src/modules/products/entities/product.entity";
import { Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";

@Entity('brands')
export class Brand {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({length: 250, nullable: false})
  name: string

  @OneToMany(() => Product, p => p.brand)
  products: Product[]
}