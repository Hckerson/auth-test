import { LoginDto } from './dto/loginDto';
import { Injectable } from '@nestjs/common';
import { SignUpDto } from './dto/signUpDto';
import { ConfigService } from '@nestjs/config';
import { Tekcify, SCOPES, RESPONSE_TYPES } from 'tekcify-auth';

@Injectable()
export class AuthService  extends Tekcify {
  private tekcifyId: string | undefined;
  private tekcifySecret: string | undefined;
  private redirectUri: string | undefined;

  constructor(private readonly configService: ConfigService) {
    super(this.tekcifyId, this.tekcifySecret)
     this.tekcifyId = this.configService.get<string>('TEKCIFY_ID');
     this.tekcifySecret = this.configService.get<string>('TEKCIFY_SECRET');
     this.redirectUri = this.configService.get<string>('REDIRECT_URI');

  }
  create(createAuthDto) {
    
    return 'This action adds a new auth';
  }

  findAll() {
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
