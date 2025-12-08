import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { GetUserDto } from '../dtos/getuser.dto';
import { AuthService } from 'src/auth/provides/auth.service';
import { User } from '../user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from '../dtos/createUser.dto';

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

  /**
   * Finds a user by the provided ID.
   * @param {number} id - The ID of the user to find.
   * @returns {undefined} - The function does not return any value.
   */
  public async findOneById(id: number) {
    return await this.usersRepository.findOneBy({ id });
  }

  public async createUser(createUserDto: CreateUserDto) {
    const userExists = await this.usersRepository.findOne({
      where: {
        email: createUserDto.email,
      },
    });
    if (userExists) {
      return 'user already exists';
    } else {
      let newUser = this.usersRepository.create(createUserDto);
      newUser = await this.usersRepository.save(newUser);
      return newUser;
    }
  }
}
