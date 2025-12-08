import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MetaData } from '../meta-data.entity';
import { Repository } from 'typeorm';
import { MetaDataDto } from '../dtos/MetaData.dto';

@Injectable()
export class MetaDataService {
  constructor(
    @InjectRepository(MetaData)
    private readonly metaDataRepository: Repository<MetaData>,
  ) {}

  public async getMetaData() {
    const metaData = await this.metaDataRepository.find();
    return metaData;
  }

  public async createMetaData(metaDataDto: MetaDataDto) {

    let newMetaData =  this.metaDataRepository.create(metaDataDto);
    console.log(newMetaData,"hjfbdjhf");
    newMetaData = await this.metaDataRepository.save(newMetaData);
    return newMetaData;
  }
}
