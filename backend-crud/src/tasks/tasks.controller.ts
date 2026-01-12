import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from 'src/entities/task.entity';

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
}
