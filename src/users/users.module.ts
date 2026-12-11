import { Module } from '@nestjs/common';

import { UsersProxyController } from './users-proxy.controller.js';
import { AuthProxyController } from './auth-proxy.controller.js';


@Module({
  controllers: [UsersProxyController, AuthProxyController]
})
export class UsersModule { }
