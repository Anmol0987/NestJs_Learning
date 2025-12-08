import {  IsJSON, IsNotEmpty } from 'class-validator';

export class MetaDataDto {

 @IsNotEmpty()
  @IsJSON()
  metaValue:string;

}
