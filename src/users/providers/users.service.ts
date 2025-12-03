import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { GetUserDto } from '../dtos/getuser.dto';
import { AuthService } from 'src/auth/provides/auth.service';

@Injectable()
export class UserService {
  constructor(
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,
  ) {}
  public findAllUser(getUserDto: GetUserDto, limit: number, offset: number) {
    if (!this.authService.isAuthenticated()) {
      console.log('user is authenticated');
      return [
        {
          firstName: 'anmol',
          email: 'a@a.com',
        },
        {
          firstName: 'anmolkf',
          email: 'aa@a.com',
        },
      ];
    }
    return 'user is not authenticated';
  }

  public findById(id: number) {
    console.log(`find the user by ${id}`);
  }
}
