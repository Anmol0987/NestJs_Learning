import { Module } from '@nestjs/common';
import { PaginationService } from './provider/pagination.provider';

@Module({
  providers: [PaginationService],
  exports: [PaginationService],
})
export class PaginationModule {}
