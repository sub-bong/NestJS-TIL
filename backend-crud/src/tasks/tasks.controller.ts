import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from 'src/entities/task.entity';
import { FindTasksDto } from './dto/find-tasks.dto';

/**
 * @description 컨트롤러는 HTTP <-> Service 어댑터
 */
@Controller('tasks')
export class TasksController {
  public constructor(private readonly taskService: TasksService) {}

  @Post()
  public async create(@Body() dto: CreateTaskDto): Promise<Task> {
    return await this.taskService.create(dto);
  }

  @Get(':id')
  public async findOne(@Param('id') id: string): Promise<Task> {
    return await this.taskService.findOne(id);
  }

  @Get()
  public async findByProject(@Query() dto: FindTasksDto): Promise<Task[]> {
    return await this.taskService.findByProject(dto);
  }
}
