import { Type } from 'class-transformer';
import { IsInt, IsNumber, IsOptional } from 'class-validator';

export class GetUserDto {
  @IsOptional()
  @IsInt()
  @Type(() => Number)
  id?: number;
}
