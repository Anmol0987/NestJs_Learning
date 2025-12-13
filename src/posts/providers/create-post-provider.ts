import { ConflictException, Injectable } from '@nestjs/common';
import { CreatePostDto } from '../dtos/CreatePost.dto';
import { ActiveUserInterface } from 'src/auth/interface/Active-user-interface';
import { UserService } from 'src/users/providers/users.service';
import { TagsService } from 'src/tags/providers/tags.service';
import { Post } from '../post.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class CreatePostProvider {
  constructor(
    private readonly userService: UserService,
    private readonly tagService: TagsService,

    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}

  public async createPost(
    createPostDto: CreatePostDto,
    user: ActiveUserInterface,
  ) {
    let author = undefined;
    let tags = undefined;
    try {
      author = await this.userService.findOneById(user.sub);

      tags = await this.tagService.findMultipleTags(createPostDto.tags || []);
    } catch (error) {
      throw new ConflictException(error);
    }

    let post = this.postRepository.create({
      ...createPostDto,
      author: author,
      tags: tags,
    });
    try {
      return await this.postRepository.save(post);
    } catch (error) {
      throw new ConflictException(error);
    }
  }
}
