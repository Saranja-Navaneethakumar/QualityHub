import {
  HttpInterceptorFn
} from '@angular/common/http';

import { catchError, throwError } from 'rxjs';

import {
  getHttpErrorMessage
} from '../utils/http-error';

export const errorInterceptor: HttpInterceptorFn =
  (req, next) => {

    return next(req).pipe(

      catchError((error: unknown) => {

        console.error(
          '[HTTP Error]',
          getHttpErrorMessage(error)
        );

        return throwError(() => error);

      })

    );

  };