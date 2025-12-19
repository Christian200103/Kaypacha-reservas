import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')   // 👈 ESTO DEBE EXISTIR
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto.nombre, dto.email, dto.password);
  }

  @Post('login')
  login(@Body() body: any) {
  console.log('LOGIN BODY BACKEND =>', body);
  return this.authService.login(body.email, body.password);
}

}
