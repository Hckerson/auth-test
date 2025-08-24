import { Request } from 'express';
import { LoginDto } from './dto/loginDto';
import { Injectable } from '@nestjs/common';
import { SignUpDto } from './dto/signUpDto';
import { ConfigService } from '@nestjs/config';
import { generateRandomKey } from '../../lib/random';
import { Tekcify, SCOPES, RESPONSE_TYPES } from 'tekcify-auth';

@Injectable()
export class AuthService extends Tekcify {
  constructor(private readonly configService: ConfigService) {
    super(process.env.TEKCIFY_ID!, process.env.TEKCIFY_SECRET!);
  }
  async login(loginDto: LoginDto, request: Request) {
    /**
     * Login a user using the tekcify-auth library
     */
    //generate random bytes
    try {
      const key = generateRandomKey(24);
      const response = await this.initializeLogin({
        // redirectUrl: 'https://4b4f401fa11e.ngrok-free.app/',
        scope: [SCOPES.EMAIL, SCOPES.PROFILE],
        responseType: RESPONSE_TYPES.CODE,
        state: key,
      });
      const result = response.data;
      const { status, message, token, login_url } = result;
      return result;
    } catch (error) {
      console.error('Error during login:', error);
    }
  }

  signup(signUpDto: SignUpDto) {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
