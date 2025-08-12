import { Injectable } from '@nestjs/common';
import { Product } from './entities/product.entity';
import { BaseService } from 'src/common/base/base.service';
import { ProductsRepository } from './products.repository';

@Injectable()
export class ProductsService extends BaseService<Product> {
  constructor(private readonly productsRepo: ProductsRepository) {
    super(productsRepo);
  }

}
