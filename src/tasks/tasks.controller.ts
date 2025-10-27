import {
  Controller,
  Get,
  Post,
  Patch,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
  Request,
  Query,
  Req,
  ParseIntPipe,
} from "@nestjs/common";
import { TasksService } from "./tasks.service";
import { JwtGuard } from "../auth/jwt.guard";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { FilterTaskDto } from "./dto/filter-task.dto";
import { User } from "../users/user.entity";


@Controller("tasks")
@UseGuards(JwtGuard)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async findAll(@Request() req, @Query() filter: FilterTaskDto) {
    return this.tasksService.findAll(req.user.userId, filter);
  }

  @Post()
  createTask(@Body() createTaskDto: CreateTaskDto, @Req() req) {
    console.log('User from JWT:', req.user);
    return this.tasksService.create(createTaskDto, req.user.userId);
  }

  @Put(':id')
  updateTask(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTaskDto,
    @Req() req
  ) {
    return this.tasksService.update(id, req.user.userId, dto);
  }

  @Patch(":id")
  async update(
    @Param("id", ParseIntPipe) id: number,
    @Request() req,
    @Body() dto: UpdateTaskDto,
  ) {
    return this.tasksService.update(id, req.user.userId, dto);
  }

  @Delete(":id")
  async deleteTask(
    @Param("id") id: string,
    @Req() req,
  ): Promise<{ message: string }> {
    const userId = req.user.id; // assuming auth middleware sets req.user
    return await this.tasksService.delete(Number(id), userId);
  }
}
