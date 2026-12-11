import { Module } from '@nestjs/common';

import { UsersProxyController } from './users-proxy.controller.js';


@Module({
  controllers: [UsersProxyController]
})
export class UsersModule { }
