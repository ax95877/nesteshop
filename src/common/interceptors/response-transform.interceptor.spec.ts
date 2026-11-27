import { CallHandler, ExecutionContext, HttpStatus } from '@nestjs/common';
import { firstValueFrom, of } from 'rxjs';
import { ResponseTransformInterceptor } from './response-transform.interceptor.js';

function createMockContext(statusCode = HttpStatus.OK): ExecutionContext {
  return {
    switchToHttp: () => ({
      getResponse: () => ({ statusCode }),
    }),
  } as unknown as ExecutionContext;
}

describe('ResponseTransformInterceptor', () => {
  const interceptor = new ResponseTransformInterceptor();

  it('wraps response data in { success, data, timestamp }', async () => {
    const next: CallHandler = {
      handle: () => of({ items: [{ id: 'p-1' }] }),
    };

    const result = await firstValueFrom(
      interceptor.intercept(createMockContext(HttpStatus.OK), next),
    );

    expect(result).toEqual({
      success: true,
      data: { items: [{ id: 'p-1' }] },
      timestamp: expect.any(String),
    });
  });

  it('returns undefined for 204 No Content responses', async () => {
    const next: CallHandler = {
      handle: () => of(undefined),
    };

    const result = await firstValueFrom(
      interceptor.intercept(createMockContext(HttpStatus.NO_CONTENT), next),
    );

    expect(result).toBeUndefined();
  });
});
