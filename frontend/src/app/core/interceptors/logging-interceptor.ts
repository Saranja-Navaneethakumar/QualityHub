import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';

import { tap, finalize } from 'rxjs';

import { isDevMode } from '@angular/core';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  if (!isDevMode()) {
      return next(req);
    }

    const startTime = performance.now();

    console.log(
      `[HTTP Request] ${req.method} ${req.url}`
    );

    return next(req).pipe(

      tap(event => {

        if (event instanceof HttpResponse) {

          console.log(
            `[HTTP Response] ${event.status} ${req.url}`
          );

        }

      }),

      finalize(() => {

        const duration = Math.round(
          performance.now() - startTime
        );

        console.log(
          `[HTTP Duration] ${req.method} ${duration}ms`
        );

      })

    );

};
