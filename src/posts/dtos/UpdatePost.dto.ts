import { CreatePostDto } from './CreatePost.dto';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsInt, IsNotEmpty } from 'class-validator';

export class UpdatePostDto extends PartialType(CreatePostDto) {
  @ApiProperty({
    description: 'this is the id of the post to be updated',
  })
  @IsNotEmpty()
  @IsInt()
  id: number;
}
