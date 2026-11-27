import type { NextFunction, Request, Response } from 'express';
import { HttpLoggerMiddleware } from './http-logger.middleware.js';

describe('HttpLoggerMiddleware', () => {
  it('calls next and logs method, url, status, and duration on response finish', () => {
    const middleware = new HttpLoggerMiddleware();
    const logSpy = vi.spyOn(
      (middleware as unknown as { logger: { log: (msg: string) => void } })
        .logger,
      'log',
    );

    let finishHandler: (() => void) | undefined;
    const req = {
      method: 'GET',
      originalUrl: '/api/products',
    } as Request;
    const res = {
      statusCode: 200,
      on: vi.fn((event: string, cb: () => void) => {
        if (event === 'finish') {
          finishHandler = cb;
        }
        return res;
      }),
    } as unknown as Response;
    const next: NextFunction = vi.fn();

    middleware.use(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(finishHandler).toBeDefined();

    finishHandler?.();
    expect(logSpy).toHaveBeenCalledWith(
      expect.stringMatching(/^GET \/api\/products 200 - \d+ms$/),
    );
  });
});
