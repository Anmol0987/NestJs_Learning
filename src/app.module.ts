import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { AuthModule } from './auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TagsModule } from './tags/tags.module';
import { MetaDataModule } from './meta-data/meta-data.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';



const ENV = process.env.NODE_ENV;
@Module({
  imports: [
    UserModule,
    PostsModule,
    AuthModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !ENV ? '.env':`.env.${ENV}`,
      load:[appConfig,databaseConfig]
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule  ],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        // entities: [User],
        autoLoadEntities:configService.get<boolean>('database.autoLoadEntities'),
        synchronize:configService.get<boolean>('database.syncronize') ,
        port:configService.get<number>('database.port'),
        host: configService.get<string>('database.host'), 
        username: configService.get<string>('database.username'),
        password: configService.get('database.password'),
        database: configService.get<string>('database.name'),
      }),
    }),
    TagsModule,
    MetaDataModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
