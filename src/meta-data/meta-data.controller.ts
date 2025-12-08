import { Body, Controller, Get, Post } from '@nestjs/common';
import { MetaDataService } from './providers/meta-data.service';
import { MetaDataDto } from './dtos/MetaData.dto';

@Controller('meta-data')
export class MetaDataController {

    constructor(
        private readonly metaDataService: MetaDataService,
    ){}

    @Get()
    public GetMetadata(){
        return this.metaDataService.getMetaData();
    }

    @Post()
    public createMetaData(@Body() metaDataDto: MetaDataDto) {

        console.log(metaDataDto);
        return this.metaDataService.createMetaData(metaDataDto);
    }
}
