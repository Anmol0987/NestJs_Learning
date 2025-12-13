import { BadRequestException, ConflictException, Injectable, RequestTimeoutException } from '@nestjs/common';
import { CreateUserDto } from '../dtos/createUser.dto';
import { User } from '../user.entity';
import { DataSource } from 'typeorm';
import { CreateManyUserDto } from '../dtos/createManyUser.dto';
import { TimeoutError } from 'rxjs';

@Injectable()
export class CreateManyUserService {
  constructor(private readonly dataSource: DataSource) {}
  public async createManyUser(createManyUserDto: CreateManyUserDto) {
    let newUsers: User[] = [];

    const queryRunner = this.dataSource.createQueryRunner();
    try{

      await queryRunner.connect();
  
      await queryRunner.startTransaction();
    }
    catch(error){
      throw new RequestTimeoutException('cannot connect to database');
    }

    try {
      for (let user of createManyUserDto.users) {
        let newUser = queryRunner.manager.create(User, user);
        const result = await queryRunner.manager.save(newUser);
        newUsers.push(result);
      }
      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new ConflictException('could not complete the transaction',{
        description:String(error),
      });
    } finally {
      await queryRunner.release();
    }
    return newUsers;
  }
}
