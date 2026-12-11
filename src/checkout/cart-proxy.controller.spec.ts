import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi, type Mocked } from 'vitest';
import { CartProxyController } from './cart-proxy.controller.js';
import { ProxyService } from '../proxy/service/proxy.service.js';

describe('CartProxyController', () => {
  let controller: CartProxyController;
  let proxyService: Mocked<Pick<ProxyService, 'proxyRequest'>>;

  beforeEach(async () => {
    proxyService = {
      proxyRequest: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CartProxyController],
      providers: [{ provide: ProxyService, useValue: proxyService }],
    }).compile();

    controller = module.get<CartProxyController>(CartProxyController);
  });

  describe('addItem', () => {
    it('should proxy POST /cart/items with body, authorization, and user info', async () => {
      const body = { productId: 'prod-uuid-1', quantity: 2 };
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'buyer-uuid-1',
        email: 'buyer@email.com',
        role: 'buyer',
      };
      const expected = { id: 'cart-1', items: [body] };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.addItem(body, authorization, user);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'checkout',
        'POST',
        '/cart/items',
        body,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });

  describe('getCart', () => {
    it('should proxy GET /cart with authorization and user info', async () => {
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'buyer-uuid-1',
        email: 'buyer@email.com',
        role: 'buyer',
      };
      const expected = { id: 'cart-1', items: [] };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.getCart(authorization, user);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'checkout',
        'GET',
        '/cart',
        undefined,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });

  describe('removeItem', () => {
    it('should proxy DELETE /cart/items/:itemId with authorization and user info', async () => {
      const itemId = 'item-uuid-1';
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'buyer-uuid-1',
        email: 'buyer@email.com',
        role: 'buyer',
      };
      const expected = { removed: true, itemId };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.removeItem(itemId, authorization, user);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'checkout',
        'DELETE',
        `/cart/items/${itemId}`,
        undefined,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });
});