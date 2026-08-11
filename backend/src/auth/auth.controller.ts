import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { GuestLoginDto } from './dto/guest-login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('guest')
  async guestLogin(@Body() dto: GuestLoginDto) {
    return this.authService.guestLogin(dto.guestName);
  }
}
