import { Module } from '@nestjs/common';
import { MetaDataController } from './meta-data.controller';
import { MetaData } from './meta-data.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MetaDataService } from './providers/meta-data.service';

@Module({
  imports: [TypeOrmModule.forFeature([MetaData])],
  providers:[MetaDataService],
  controllers: [MetaDataController],
})
export class MetaDataModule {}
