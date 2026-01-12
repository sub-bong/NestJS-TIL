import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from 'src/entities/project.entity';
import { Repository } from 'typeorm';
import { CreateProjectDto } from './dto/create-project.dto';

@Injectable()
export class ProjectsService {
  public constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
  ) {}

  public async create(dto: CreateProjectDto): Promise<Project> {
    const project = this.projectRepository.create({
      name: dto.name,
      ownerId: dto.ownerId,
    });

    try {
      return await this.projectRepository.save(project);
    } catch (e) {
      throw new ConflictException(
        `해당 소유자에 대한 프로젝트가 이미 존재합니다. ${e}`,
      );
    }
  }

  public async findOne(id: string): Promise<Project> {
    const project = await this.projectRepository.findOne({ where: { id } });

    if (!project) {
      throw new NotFoundException('Project를 찾지 못하였습니다.');
    }

    return project;
  }
}
