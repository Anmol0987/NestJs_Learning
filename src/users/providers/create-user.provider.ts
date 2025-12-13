import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { CreateUserDto } from '../dtos/createUser.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user.entity';
import { HashingService } from 'src/auth/providers/hashing.service';
import { error } from 'console';

@Injectable()
export class CreateUserService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    @Inject(forwardRef(() => HashingService))
    private readonly hashingService: HashingService,
  ) {}

  public async createUser(createUserDto: CreateUserDto) {
    let existingUser = undefined;
    try {
      existingUser = await this.usersRepository.findOne({
        where: {
          email: createUserDto.email,
        },
      });
    } catch (error) {
      throw new RequestTimeoutException('unable to process the request');
    }
    if (existingUser) {
      throw new BadRequestException('user already exists');
    }
    const hashPassword = await this.hashingService.hashPassword(
      createUserDto.password,
    );
    let newUser = this.usersRepository.create({
      ...createUserDto,
      password: hashPassword,
    });

    try {
      newUser = await this.usersRepository.save(newUser);
    } catch (error) {
      throw new RequestTimeoutException('unable to process the request');
    }
    console.log(newUser,"+++++++++")
    return newUser;
  }
}
