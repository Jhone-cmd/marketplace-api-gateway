import { Module } from '@nestjs/common';
import { PaymentsProxyController } from './payments-proxy.controller.js';
import { ProxyModule } from '../proxy/proxy.module.js';

@Module({
  imports: [ProxyModule],
  controllers: [PaymentsProxyController]
})
export class PaymentsModule { }
