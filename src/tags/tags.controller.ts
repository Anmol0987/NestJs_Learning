import { Body, Controller, Delete, ParseIntPipe, Post, Query } from '@nestjs/common';
import { TagsService } from './providers/tags.service';
import { CreateTagsDto } from './dtos/createTag.dto';

@Controller('tags')
export class TagsController {
  constructor(private readonly tagService: TagsService) {}

  @Post()
  public cretaTag(@Body() cretaeTagDto: CreateTagsDto) {
    return this.tagService.createTag(cretaeTagDto);
  }

  @Delete()
  public deleteTagById(@Query('id',ParseIntPipe) id: number) {
    return this.tagService.deleteTag(id);
  }

  @Delete('/soft-delete')
  public softDeleteTagById(@Query('id',ParseIntPipe) id: number) {
    return this.tagService.softDeleteTag(id);
  }
}
