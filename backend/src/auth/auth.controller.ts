import { Request } from 'express';
import { LoginDto } from './dto/loginDto';
import { SignUpDto } from './dto/signUpDto';
import { AuthService } from './auth.service';
import { Controller, Get, Post, Body, Patch, Param, Delete, Req } from '@nestjs/common';

@Controller('auth/Tekcify')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() loginDto: LoginDto,@Req() request:Request) {
    return this.authService.login(loginDto,request );
  }

  @Post('signup')
  signup(@Body() signUpDto: SignUpDto) {
    return this.authService.signup(signUpDto);
  }

  @Get('yam')
  findOne(@Param('id') id: string) {
    return 'this is a mango';
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthDto) {
    return this.authService.update(+id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
