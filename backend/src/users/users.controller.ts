import { Controller, Patch, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard, new RolesGuard('ADMIN'))
  @Patch(':id/make-admin')
  makeAdmin(@Param('id') id: string) {
    return this.usersService.makeAdmin(+id);
  }
}
