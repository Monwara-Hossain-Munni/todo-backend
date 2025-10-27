import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Task } from "./tasks.entity";
import { User } from "../users/user.entity";
import { UsersService } from "../users/users.service";
import { CreateTaskDto } from "./dto/create-task.dto";
import { FilterTaskDto } from './dto/filter-task.dto';
import { UpdateTaskDto } from "./dto/update-task.dto";


@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly repo: Repository<Task>, // ✅ inject repository
    private readonly usersService: UsersService,
  ) {}

  async findAll(userId: number, filter?: FilterTaskDto): Promise<{ tasks: Task[]; total: number}> { 
    const page = filter?.page ?? 1;
    const limit = filter?.limit ?? 1000;
    const skip = (page - 1) * limit;

    const qb = this.repo.createQueryBuilder("task")
      .leftJoinAndSelect("task.user", "user")
      .where("user.id = :userId", { userId });

    if (filter?.priority) {
      qb.andWhere("task.priority = :priority", { priority: filter.priority });
    }

    if (filter?.completed !== undefined) {
      const completed = filter.completed === "true" || filter.completed === true;
      qb.andWhere("task.completed = :completed", { completed });
    }

    qb.orderBy("task.id", "DESC").skip(skip).take(limit);
    const [tasks, total] = await qb.getManyAndCount(); 
    return { tasks, total };
  }

  async findOne(id: number, userId: number): Promise<Task> {
    const task = await this.repo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!task) {
      throw new NotFoundException("Task not found");
    }
    return task;
  }

  async create(createTaskDto: CreateTaskDto, userId: number): Promise<Task> {
    const task = this.repo.create({
      title: createTaskDto.title,
      description: createTaskDto.description,
      priority: createTaskDto.priority,
      completed: false,
      user: { id: userId }, 
    });

    return await this.repo.save(task);
  }

  async update(id: number, userId: number, dto: UpdateTaskDto) {
    const task = await this.repo.findOne({ where: { id, user: { id: userId } } });
    if (!task) throw new NotFoundException('Task not found');

    Object.assign(task, dto);
    return this.repo.save(task);
  }


  async toggleTaskCompleted(id: number, userId: number): Promise<Task> {
    const task = await this.repo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!task) {
      throw new NotFoundException("Task not found");
    }
    task.completed = !task.completed;
    return this.repo.save(task);
  }

  async delete(id: number, userId: number): Promise<{ message: string }> {
    const task = await this.repo.findOne({
      where: { id, user: { id: userId } },
    });
    if (!task) {
      throw new NotFoundException("Task not found");
    }
    await this.repo.delete(id);
    return { message: "Task deleted successfully" };
  }
}
