import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/createUser.dto';
import { GetUserDto } from './dtos/getuser.dto';
import { PatchUserDto } from './dtos/patchuser.dto';
import { UserService } from './providers/users.service';
import { ApiTags } from '@nestjs/swagger';
import { CreateManyUserService } from './providers/createManyUser.provider';
import { CreateManyUserDto } from './dtos/createManyUser.dto';
import { AccessTokenGuard } from 'src/auth/guard/access-token.guard';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { AuthType } from 'src/auth/enum/authType.enum';

/**
 * Controller for managing users.
 */
@Controller('users')
@ApiTags('Users')
export class UsersController {
  constructor(private readonly userService: UserService) {}
  /**
   * Find all users based on the given filters.
   *
   * @param getUserDto The filters for finding users.
   * @param limit The maximum number of users to return.
   * @param offset The number of users to skip before returning results.
   *
   * @returns The list of found users.
   */
  @Get('/:id?')
  public getUsers(
    @Param() getUserDto: GetUserDto,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    console.log(getUserDto, limit, offset);
    // return this.userService.findAllUser(getUserDto, limit, offset);
  }

  /**
   * Create a new user.
   *
   * @param createUserDto The data to create a new user.
   *
   * @returns A message indicating that the user was created successfully.
   */
  @Post()
  @Auth(AuthType.None)
  public createUser(@Body() createUserDto: CreateUserDto) {
    return this.userService.createUser(createUserDto);
  }

  @Post('/create-many')
  public async createManyUser(@Body() createManyUser: CreateManyUserDto) {
    return this.userService.createManyUser(createManyUser);
  }

  /**
   * Patch an existing user.
   *
   * @param patchUserDto The data to update an existing user.
   *
   * @returns A message indicating that the user was patched successfully.
   */
  @Patch()
  public patchUser(@Body() patchUserDto: PatchUserDto) {
    console.log(patchUserDto);
    return 'patch';
  }
}
