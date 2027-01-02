import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpStatusCode } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, EMPTY, throwError } from 'rxjs';

export const loginInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');

  const authReq = token
    ? req.clone({
      withCredentials: true,
      headers: req.headers.set('Authorization', `Bearer ${token}`)
    })
    : req;

  return next(authReq).pipe(
    catchError(error => {
      if (error.status === HttpStatusCode.Unauthorized || error.status === HttpStatusCode.Forbidden) {
        localStorage.removeItem('token');
        localStorage.removeItem('rol');
        router.navigate(['/']);
        return EMPTY;
      }
      return throwError(() => error);
    })
  );
};
