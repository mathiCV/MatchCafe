import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route) => {
  const router = inject(Router);
  const token = localStorage.getItem('token');
  const rol = localStorage.getItem('rol');

  if (!token) {
    return router.createUrlTree(['/']); // o ['/acceder'] si prefieres ir directo al login
  }

  const expectedRole = route.data?.['role'] as string | undefined;
  if (expectedRole && rol !== expectedRole) {
    return router.createUrlTree(['/']);
  }

  return true;
};
