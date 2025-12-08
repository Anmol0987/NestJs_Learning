import { Module } from '@nestjs/common';
import { PostsController } from './posts.controller';
import { PostsService } from './providers/posts.service';
import { UserModule } from 'src/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { MetaData } from 'src/meta-data/meta-data.entity';
import { TagsModule } from 'src/tags/tags.module';

@Module({
  imports: [UserModule,TagsModule,TypeOrmModule.forFeature([Post,MetaData])],
  controllers: [PostsController],
  providers: [PostsService],
})
export class PostsModule {}
