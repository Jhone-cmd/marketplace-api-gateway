import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi, type Mocked } from 'vitest';
import { ProxyService } from '../proxy/service/proxy.service.js';
import { OrdersProxyController } from './order-proxy.controller.js';

describe('OrdersProxyController', () => {
  let controller: OrdersProxyController;
  let proxyService: Mocked<Pick<ProxyService, 'proxyRequest'>>;

  beforeEach(async () => {
    proxyService = {
      proxyRequest: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [OrdersProxyController],
      providers: [{ provide: ProxyService, useValue: proxyService }],
    }).compile();

    controller = module.get<OrdersProxyController>(OrdersProxyController);
  });

  describe('checkout', () => {
    it('should proxy POST /cart/checkout with body, authorization, and user info', async () => {
      const body = { paymentMethod: 'credit_card', addressId: 'addr-1' };
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'buyer-uuid-1',
        email: 'buyer@email.com',
        role: 'buyer',
      };
      const expected = { orderId: 'order-uuid-1', status: 'created' };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.checkout(body, authorization, user);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'checkout',
        'POST',
        '/cart/checkout',
        body,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });

  describe('listOrders', () => {
    it('should proxy GET /orders with authorization and user info', async () => {
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'buyer-uuid-1',
        email: 'buyer@email.com',
        role: 'buyer',
      };
      const expected = [{ id: 'order-uuid-1', status: 'paid' }];
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.listOrders(authorization, user);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'checkout',
        'GET',
        '/orders',
        undefined,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });

  describe('getOrder', () => {
    it('should proxy GET /orders/:id with authorization and user info', async () => {
      const id = 'order-uuid-1';
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'buyer-uuid-1',
        email: 'buyer@email.com',
        role: 'buyer',
      };
      const expected = { id, status: 'paid', items: [] };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.getOrder(id, authorization, user);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'checkout',
        'GET',
        `/orders/${id}`,
        undefined,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });
});