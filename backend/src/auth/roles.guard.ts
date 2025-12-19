import { CanActivate, ExecutionContext } from '@nestjs/common';

export class RolesGuard implements CanActivate {
  constructor(private readonly role: 'ADMIN' | 'USER') {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();

    // 👇 AQUÍ ESTÁ LA CLAVE
    return request.user?.rol === this.role;
  }
}
