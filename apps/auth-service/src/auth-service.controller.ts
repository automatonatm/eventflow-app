import { Body, Controller, Post } from '@nestjs/common';
import { AuthServiceService } from './auth-service.service';

@Controller('auth')
export class AuthServiceController {
  constructor(private readonly authServiceService: AuthServiceService) {}

  @Post('register')
  register(@Body() user: { name: string; email: string }) {
    return this.authServiceService.registeruser(user);
  }
}
