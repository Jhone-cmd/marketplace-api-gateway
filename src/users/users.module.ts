import { Module } from '@nestjs/common';

import { UsersProxyController } from './users-proxy.controller.js';
import { AuthProxyController } from './auth-proxy.controller.js';
import { ProxyModule } from '../proxy/proxy.module.js';


@Module({
  imports: [ProxyModule],
  controllers: [UsersProxyController, AuthProxyController]
})
export class UsersModule { }
