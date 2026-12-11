import { Test, TestingModule } from '@nestjs/testing';
import { beforeEach, describe, expect, it, vi, type Mocked } from 'vitest';
import { PaymentsProxyController } from './payments-proxy.controller.js';
import { ProxyService } from '../proxy/service/proxy.service.js';

describe('PaymentsProxyController', () => {
  let controller: PaymentsProxyController;
  let proxyService: Mocked<Pick<ProxyService, 'proxyRequest'>>;

  beforeEach(async () => {
    proxyService = {
      proxyRequest: vi.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [PaymentsProxyController],
      providers: [{ provide: ProxyService, useValue: proxyService }],
    }).compile();

    controller = module.get<PaymentsProxyController>(PaymentsProxyController);
  });

  describe('getPaymentByOrderId', () => {
    it('should proxy GET /payments/:orderId with authorization and user info', async () => {
      const orderId = 'order-uuid-1';
      const authorization = 'Bearer jwt-token';
      const user = {
        userId: 'buyer-uuid-1',
        email: 'buyer@email.com',
        role: 'buyer',
      };
      const expected = {
        id: 'payment-uuid-1',
        orderId,
        status: 'approved',
      };
      proxyService.proxyRequest.mockResolvedValue(expected);

      const result = await controller.getPaymentByOrderId(
        orderId,
        authorization,
        user,
      );

      expect(proxyService.proxyRequest).toHaveBeenCalledWith(
        'payments',
        'GET',
        `/payments/${orderId}`,
        undefined,
        { authorization },
        user,
      );
      expect(result).toEqual(expected);
    });
  });
});