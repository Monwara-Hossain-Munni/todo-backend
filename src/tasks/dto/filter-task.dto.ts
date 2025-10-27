import { IsOptional, IsIn, IsString, Min, IsInt } from "class-validator";
import { Type } from "class-transformer";
export class FilterTaskDto {
  @IsOptional()
  @IsString()
  @IsIn(['low', 'normal', 'high'])
  priority?: string;
 
  @IsOptional()
  @IsString()
  @IsIn(["true", "false"])
  completed?: string | boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
  
}
