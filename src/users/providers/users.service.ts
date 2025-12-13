import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { GetUserDto } from '../dtos/getuser.dto';
import { AuthService } from 'src/auth/providers/auth.service';
import { User } from '../user.entity';
import { DataSource, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from '../dtos/createUser.dto';
import { CreateManyUserService } from './createManyUser.provider';
import { CreateManyUserDto } from '../dtos/createManyUser.dto';
import { CreateUserService } from './create-user.provider';
import { FindOneUserByEmailProvider } from './findOneUserByEmail.provider';

/**
 * Service for managing users.
 */
@Injectable()
export class UserService {
  /**
   * Constructs a new instance of the UserService class.
   * @param {AuthService} authService - The AuthService instance.
   */
  constructor(
    private readonly createManyUserService: CreateManyUserService,
    private readonly createUserService: CreateUserService,
    private readonly findOneUserByEmailProvider: FindOneUserByEmailProvider,

    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,

    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}
  /**
   * Finds all users based on the provided parameters.
   * @param {GetUserDto} getUserDto - The GetUserDto instance containing the parameters for the search.
   * @param {number} limit - The maximum number of records to return.
   * @param {number} offset - The offset in the records to start returning from.
   * @returns {array} The array of users matching the search criteria.
   * @throws If the user is not authenticated, an empty array is returned.
   */
  // public findAllUser(getUserDto: GetUserDto, limit: number, offset: number) {
  //   if (!this.authService.isAuthenticated()) {
  //     console.log('user is authenticated');
  //     return [
  //       {
  //         firstName: 'anmol',
  //         email: 'a@a.com',
  //       },
  //       {
  //         firstName: 'anmolkf',
  //         email: 'aa@a.com',
  //       },
  //     ];
  //   }
  //   return 'user is not authenticated';
  // }

  /**
   * Finds a user by the provided ID.
   * @param {number} id - The ID of the user to find.
   * @returns {undefined} - The function does not return any value.
   */
  public async findOneById(id: number) {
    return await this.usersRepository.findOneBy({ id });
  }

  public async createUser(createUserDto: CreateUserDto) {
    return await this.createUserService.createUser(createUserDto);
  }
  public async createManyUser(createManyUser: CreateManyUserDto) {
    return this.createManyUserService.createManyUser(createManyUser);
  }

  public async findUserByEmail(email: string) {
    return this.findOneUserByEmailProvider.findOneUserByEmail(email);
  }
}
