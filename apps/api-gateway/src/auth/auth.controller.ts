import { RegisterDto, LoginDto } from '@app/common';
import { AuthService } from './auth.service';
import { Body, Controller, Get, Headers, Post } from '@nestjs/common';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() body: RegisterDto) {
    return this.authService.register(body);
  }

  @Post('login')
  login(@Body() body: LoginDto) {
    return this.authService.login(body);
  }

  @Get('profile')
  getProfile(@Headers('authorization') authorization: string) {
    return this.authService.getProfile(authorization);
  }
}
