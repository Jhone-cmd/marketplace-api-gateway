import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProxyModule } from '../proxy/proxy.module.js';

@Module({
  imports: [ProxyModule],
  controllers: [ProductsController]
})
export class ProductsModule { }
