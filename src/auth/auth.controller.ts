import { Controller, Post } from '@nestjs/common';
import { AuthService } from './provides/auth.service';
import { ApiTags } from '@nestjs/swagger';

@Controller('auth')
@ApiTags('Auth')

export class AuthController {
    constructor(
        private readonly authService:AuthService
    ){}

    @Post('/login')
    public login(){
        return this.authService.login('anm@a.com', 'anmol', 1);

    }
}
