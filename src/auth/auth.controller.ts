import { Controller, Post } from '@nestjs/common';
import { AuthService } from './provides/auth.service';

@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService:AuthService
    ){}

    @Post('/login')
    public login(){
        return this.authService.login('anm@a.com', 'anmol', 1);

    }
}
