import { Module } from '@nestjs/common';
import { AdminController } from './admin/admin.controller';
import { ClientController } from './client/client.controller';
import { ProductsService } from './products.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './entities/product.entity';
import { ProductsRepository } from './products.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Product])],
  providers: [ProductsRepository, ProductsService],
  controllers: [AdminController, ClientController],
  exports: [ProductsService]
})
export class ProductsModule { }
