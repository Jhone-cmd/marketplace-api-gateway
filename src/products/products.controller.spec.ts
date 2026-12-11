import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi, type Mocked } from 'vitest';
import { ProductsController } from './products.controller.js';
import { ProxyService } from '../proxy/service/proxy.service.js';

describe('ProductsController', () => {
  let controller: ProductsController;
  let proxyService: Mocked<Pick<ProxyService, 'proxyRequest'>>;

  beforeEach(async () => {
    proxyService = {
      proxyRequest: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [{ provide: ProxyService, useValue: proxyService }],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  describe('create', () => {
    it('should proxy POST /products with body, authorization, and user info', async () => {
      const body = {
        name: 'Notebook',
        price: 3500,
        description: 'Gaming laptop',
      };
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'seller-uuid-1',
        email: 'seller@email.com',
        role: 'seller',
      };
      const expected = { id: 'prod-uuid-1', ...body };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.create(body, authorization, user);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'products',
        'POST',
        '/products',
        body,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });

  describe('findAll', () => {
    it('should proxy GET /products', async () => {
      const expected = [{ id: 'prod-uuid-1', name: 'Notebook' }];
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.findAll();

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'products',
        'GET',
        '/products',
      );
      expect(result).toEqual(expected);
    });
  });

  describe('findBySeller', () => {
    it('should proxy GET /products/seller/:sellerId', async () => {
      const sellerId = 'seller-uuid-1';
      const expected = [{ id: 'prod-uuid-1', sellerId }];
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.findBySeller(sellerId);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'products',
        'GET',
        `/products/seller/${sellerId}`,
      );
      expect(result).toEqual(expected);
    });
  });

  describe('findOne', () => {
    it('should proxy GET /products/:id', async () => {
      const id = 'prod-uuid-1';
      const expected = { id, name: 'Notebook' };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.findOne(id);

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'products',
        'GET',
        `/products/${id}`,
      );
      expect(result).toEqual(expected);
    });
  });
});