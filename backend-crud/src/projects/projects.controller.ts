import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { Project } from 'src/entities/project.entity';

@Controller('projects')
export class ProjectsController {
  public constructor(private readonly projectService: ProjectsService) {}

  @Post()
  public async create(@Body() dto: CreateProjectDto): Promise<Project> {
    return await this.projectService.create(dto);
  }

  @Get(':id')
  public async findOne(@Param('id') id: string): Promise<Project> {
    return await this.projectService.findOne(id);
  }
}
