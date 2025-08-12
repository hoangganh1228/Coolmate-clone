import { Column, Entity, ManyToOne, Unique } from 'typeorm';
import { ProductVariant } from './product-variant.entity';
import { BaseEntity } from 'src/common/base/base.entity';

@Entity('variant_attributes')
@Unique(['variant', 'attribute_name'])
export class VariantAttribute extends BaseEntity {
  @ManyToOne(() => ProductVariant, v => v.attributes, { onDelete: 'CASCADE' })
  variant: ProductVariant;

  @Column({ length: 100 })
  attribute_name: string;

  @Column({ length: 100 })
  attribute_value: string;
}
