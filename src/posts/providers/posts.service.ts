import { Injectable } from '@nestjs/common';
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

@Injectable()
export class PostsService {
  constructor(
    private readonly userService: UserService,
    private readonly tagService: TagsService,
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
    @InjectRepository(MetaData)
    private readonly metaDataRepository: Repository<MetaData>,
    private readonly configService: ConfigService,
  ) {}
  public async findAll() {
    const testConfig = this.configService.get('TEST_CONFIG');

    console.log('TEST_CONFIG', testConfig);
    let post = await this.postRepository.find({
      relations: {
        metaOptions: true,
        author: true,
        tags: true,
      },
    });
    return post;
  }

  public async createPost(createPostDto: CreatePostDto) {
    console.log('createPostDto', createPostDto);
    let author = await this.userService.findOneById(createPostDto.authorId);

    let tags = await this.tagService.findMultipleTags(createPostDto.tags || []);

    let post = this.postRepository.create({
      ...createPostDto,
      author: author,
      tags: tags,
    });
    return await this.postRepository.save(post);
  }

  public async deletePostById(id: number) {
    await this.postRepository.delete(id);
    return { deleted: true, id };
  }

  public async updatePost(updatePostDto: UpdatePostDto) {
    const tags = await this.tagService.findMultipleTags(
      updatePostDto.tags || [],
    );

    const post = await this.postRepository.findOneBy({ id: updatePostDto.id });

    post.title = updatePostDto.title ?? post.title;
    post.content = updatePostDto.content ?? post.content;
    post.postType = updatePostDto.postType ?? post.postType;
    post.status = updatePostDto.status ?? post.status;
    post.slug = updatePostDto.slug ?? post.slug;
    post.featuredImageUrl =
      updatePostDto.featuredImageUrl ?? post.featuredImageUrl;
    post.publishOn = updatePostDto.publishOn ?? post.publishOn;

    post.tags = tags;
    return await this.postRepository.save(post);
  }
}
