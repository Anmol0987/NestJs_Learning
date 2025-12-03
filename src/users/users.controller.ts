import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Headers,
  Ip,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/createUser.dto';
import { GetUserDto } from './dtos/getuser.dto';
import { PatchUserDto } from './dtos/patchuser.dto';
import { UserService } from './providers/users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly userService: UserService) {}
  @Get('/:id?')
  public getUsers(
    @Param() getUserDto: GetUserDto,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    console.log(getUserDto, limit, offset);
    return this.userService.findAllUser(getUserDto, limit, offset);
  }

  @Post()
  public createUser(@Body() createUserDto: CreateUserDto) {
    console.log(createUserDto instanceof CreateUserDto);
    return 'post user';
  }

  @Patch()
  public patchUser(@Body() patchUserDto: PatchUserDto) {
    console.log(patchUserDto);
    return 'patch';
  }
}
