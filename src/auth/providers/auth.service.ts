import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { UserService } from 'src/users/providers/users.service';
import { SignInUserDto } from '../dtos/SigninUser.Dto';
import { SignInProvider } from './signIn.provider';

@Injectable()
export class AuthService {
  constructor(
    @Inject(forwardRef(() => UserService))
    private readonly userService: UserService,

    private readonly signInProvider: SignInProvider,
  ) {}

  public async signInUser(signInUserDto: SignInUserDto) {
    return await this.signInProvider.signInUser(signInUserDto);
  }
}
