import {
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
  IsEnum,
  IsOptional,
  Matches,
  IsJSON,
  IsUrl,
  IsISO8601,
  IsArray,
  ValidateNested,
  IsInt,
} from 'class-validator';
import { postType } from '../enums/postType';
import { PostStatus } from '../enums/PostStatus';
import { MetaDataDto } from '../../meta-data/dtos/MetaData.dto';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePostDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(96)
  @ApiProperty({
    description: 'this is the title of the post',
    example: 'My first post',
  })
  title: string;

  @IsNotEmpty()
  @IsEnum(postType)
  @ApiProperty({
    enum: postType,
    description: 'this is the type of the post',
  })
  postType: postType;

  @IsNotEmpty()
  @IsString()
  @MaxLength(96)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message:
      'slug should be small letter and uses only "-" and withoutspace foe example "my-url"',
  })
  @ApiProperty({
    example: 'my-first-post',
    description: 'this is the slug of the post',
  })
  slug: string;

  @IsNotEmpty()
  @IsEnum(PostStatus)
  @ApiProperty({
    enum: PostStatus,
    description: 'this is the type of the post',
  })
  status: PostStatus;

  @IsOptional()
  @IsString()
  @ApiPropertyOptional({
    description: 'this is the content of the post',
    example: 'This is my first post content',
  })
  content?: string;

  @IsOptional()
  @IsJSON()
  @ApiPropertyOptional({
    description: 'this is the schema of the post',
    example:
      '{\r\n    "@context": "https:\/\/schema.org",\r\n    "@type": "Person"\r\n  }',
  })
  schema?: string;

  @IsOptional()
  @IsUrl()
  @MaxLength(1024)
  @ApiPropertyOptional({
    description: 'this is the featured image url of the post',
    example: 'https://example.com/image.jpg',
  })
  featuredImageUrl?: string;

  @IsISO8601()
  @IsOptional()
  @ApiPropertyOptional({
    description: 'this is the publish date of the post',
    example: '2023-10-01T12:00:00Z',
  })
  publishOn?: Date;

  @IsOptional()
  @IsArray()
  @IsInt({each:true})
  @ApiPropertyOptional({
    description: 'this is the tags of the post',
    example: [1,2],
  })
  tags?: number[];

  @ApiPropertyOptional({
    type: 'array',
    required: false,
    items:{
      type:'object',
      properties:{
        metaValue: {
          type: 'jsoon',
          description: 'the meta value in json format',
          example: '{"sidebarEnable":true}',
        }
      }
    }
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => MetaDataDto)
  metaOptions?: MetaDataDto|null;


  @IsInt()
  @IsNotEmpty()
  @ApiProperty({
    type: 'integer',
    required: true,
    example: 1,
  })
  authorId:number
}
