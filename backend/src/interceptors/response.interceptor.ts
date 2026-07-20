import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Response<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: unknown;
}

interface PaginatedData<T> {
  data: T;
  meta: unknown;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, Response<T>> {
  intercept(
    _context: ExecutionContext,
    next: CallHandler,
  ): Observable<Response<T>> {
    return next.handle().pipe(
      map((data: unknown): Response<T> => {
        // If the response is already formatted, return it as is
        if (data && typeof data === 'object' && 'success' in data) {
          return data as Response<T>;
        }

        // Handle pagination metadata if present in the data object
        let meta: unknown = null;
        let responseData: unknown = data;

        if (
          data &&
          typeof data === 'object' &&
          'meta' in data &&
          'data' in data
        ) {
          const paginated = data as PaginatedData<T>;
          meta = paginated.meta;
          responseData = paginated.data;
        }

        return {
          success: true,
          message: 'Success',
          data: (responseData === undefined ? null : responseData) as T,
          meta,
        };
      }),
    );
  }
}
