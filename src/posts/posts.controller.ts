import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { PostsService } from './providers/posts.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PatchUserDto } from 'src/users/dtos/patchuser.dto';
import { CreatePostDto } from './dtos/CreatePost.dto';
import { UpdatePostDto } from './dtos/UpdatePost.dto';
import { GetPostDto } from './dtos/GetPost.dto';
import { ActiveUser } from 'src/auth/decorators/activeUser.decorator';
import { ActiveUserInterface } from 'src/auth/interface/Active-user-interface';

@Controller('posts')
@ApiTags('Posts')
export class PostsController {
  constructor(private readonly postService: PostsService) {}

  @Get('/:userId?')
  public getAllPosts(
    @Param('userId') userId: string,
    @Query() postQuery: GetPostDto,
  ) {
    console.log(postQuery);
    return this.postService.findAll(userId, postQuery);
  }

  @Post()
  @ApiOperation({
    summary: 'Create a new post',
  })
  @ApiResponse({
    status: 201,
    description: 'Post created successfully',
  })
  public createPost(@Body() createPostDto: CreatePostDto, @ActiveUser() user:ActiveUserInterface) {
    return this.postService.createPost(createPostDto,user);
  }

  @Patch()
  public updatePost(@Body() updatePostDto: UpdatePostDto) {
    return this.postService.updatePost(updatePostDto);
  }

  @Delete()
  public deletePostById(@Query('id', ParseIntPipe) id: number) {
    console.log(id);
    return this.postService.deletePostById(id);
  }
}
