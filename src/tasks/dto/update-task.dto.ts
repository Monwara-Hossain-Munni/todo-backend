import { IsOptional, IsString, IsBoolean, IsEnum } from "class-validator";

export class UpdateTaskDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  completed?: boolean;

  @IsOptional()
  @IsEnum(["low", "normal", "high"])
  priority?: "low" | "normal" | "high";
}
