import { forwardRef, Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UserService } from './providers/users.service';
import { AuthModule } from 'src/auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { CreateManyUserService } from './providers/createManyUser.provider';
import { CreateUserService } from './providers/create-user.provider';
import { FindOneUserByEmailProvider } from './providers/findOneUserByEmail.provider';
import { ConfigModule } from '@nestjs/config';
import jwtConfig from 'src/auth/config/jwt.config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    forwardRef(() => AuthModule),
    TypeOrmModule.forFeature([User]),
  ],
  controllers: [UsersController],
  providers: [
    UserService,
    CreateManyUserService,
    CreateUserService,
    FindOneUserByEmailProvider,
  ],
  exports: [UserService],
})
export class UserModule {}
