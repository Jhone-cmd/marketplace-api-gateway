import { Module } from '@nestjs/common';
import { ProxyModule } from '../proxy/proxy.module.js';
import { CartProxyController } from './cart-proxy.controller.js';
import { OrdersProxyController } from './order-proxy.controller.js';


@Module({
    imports: [ProxyModule],
    controllers: [CartProxyController, OrdersProxyController],
})
export class CheckoutModule { }
