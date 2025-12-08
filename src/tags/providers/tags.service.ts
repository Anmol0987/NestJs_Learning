import { Injectable } from '@nestjs/common';
import { CreateTagsDto } from '../dtos/createTag.dto';
import { Tag } from '../tag.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

@Injectable()
export class TagsService {
  constructor(
    @InjectRepository(Tag)
    private readonly tagRepository: Repository<Tag>,
  ) {}

  public async createTag(createTagDto: CreateTagsDto) {
    const tag = this.tagRepository.create(createTagDto);
    console.log('tag-createTag', tag);
    return await this.tagRepository.save(tag);
  }

  public async findMultipleTags(tags: number[]) {
    let result = await this.tagRepository.find({
      where: {
        id: In(tags),
      },
    });
    return result;
  }
  public async deleteTag(id: number) {
    await this.tagRepository.delete(id);
    return { deleted: true, id };
  }

   public async softDeleteTag(id: number) {
    await this.tagRepository.softDelete(id);
    return { deleted: true, id };
  }
}
