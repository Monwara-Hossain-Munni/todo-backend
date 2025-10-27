import { IsString, IsBoolean, IsOptional, IsIn } from "class-validator";

export class CreateTaskDto {
  /* title: string;
  description?: string;
  priority?: "low" | "normal" | "high"; */

  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(["low", "normal", "high"])
  priority?: "low" | "normal" | "high";

  @IsBoolean()
  completed?: boolean;
}
