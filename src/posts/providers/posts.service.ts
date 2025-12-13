import {
  BadRequestException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { UserService } from 'src/users/providers/users.service';
import { CreatePostDto } from '../dtos/CreatePost.dto';
import { MetaDataService } from 'src/meta-data/providers/meta-data.service';
import { In, Repository } from 'typeorm';
import { Post } from '../post.entity';
import { MetaData } from 'src/meta-data/meta-data.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { TagsService } from 'src/tags/providers/tags.service';
import { UpdatePostDto } from '../dtos/UpdatePost.dto';
import { ConfigService } from '@nestjs/config';
import { GetPostDto } from '../dtos/GetPost.dto';
import { PaginationService } from 'src/common/pagination/provider/pagination.provider';
import { Paginated } from 'src/common/pagination/interface/paginated.interface';
import { ActiveUserInterface } from 'src/auth/interface/Active-user-interface';
import { CreatePostProvider } from './create-post-provider';

@Injectable()
export class PostsService {
  constructor(
    private readonly tagService: TagsService,
    private readonly paginationService: PaginationService,
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,

    private readonly createPOstProvider:CreatePostProvider
    
  ) {}
  public async findAll(userId: string, postQueryDto: GetPostDto):Promise<Paginated<Post>> {
    let post = this.paginationService.paginatedQuery(
      {
         limit: postQueryDto.limit,
         page: postQueryDto.page },
      this.postRepository,
    );
    return post;
  }

  public async createPost(createPostDto: CreatePostDto,user:ActiveUserInterface) {
    return this.createPOstProvider.createPost(createPostDto,user)

  }

  public async deletePostById(id: number) {
    await this.postRepository.delete(id);
    return { deleted: true, id };
  }

  public async updatePost(updatePostDto: UpdatePostDto) {
    let tags = undefined;
    let post = undefined;
    try {
      tags = await this.tagService.findMultipleTags(updatePostDto.tags || []);
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try again later',
      );
    }

    if (updatePostDto.tags.length != tags.length || !tags) {
      throw new BadRequestException(
        'Please check your tags, some of them are not valid',
      );
    }

    try {
      post = await this.postRepository.findOneBy({ id: updatePostDto.id });
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try again later',
      );
    }

    if (!post) {
      throw new BadRequestException('Post id not found');
    }
    post.title = updatePostDto.title ?? post.title;
    post.content = updatePostDto.content ?? post.content;
    post.postType = updatePostDto.postType ?? post.postType;
    post.status = updatePostDto.status ?? post.status;
    post.slug = updatePostDto.slug ?? post.slug;
    post.featuredImageUrl =
      updatePostDto.featuredImageUrl ?? post.featuredImageUrl;
    post.publishOn = updatePostDto.publishOn ?? post.publishOn;
    post.tags = tags;

    try {
      await this.postRepository.save(post);
    } catch (error) {
      throw new RequestTimeoutException(
        'Unable to process your request at the moment please try again later',
      );
    }
    return post;
  }
}
