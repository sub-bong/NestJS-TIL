import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Task } from 'src/entities/task.entity';
import { Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { FindTasksDto } from './dto/find-tasks.dto';

/**
 * @description 서비스 계층: 1. 비즈니스 규칙을 실행 2. 도메인 상태를 변경하거나 조회 3. 도메인 규칙 위반을 판단
 */
@Injectable()
export class TasksService {
  public constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  public async create(dto: CreateTaskDto): Promise<Task> {
    const task = this.taskRepository.create({
      // create 메서드는 엔티티 객체만 생성함(DB에 반영 X)
      title: dto.title,
      description: dto.description ?? null,
      projectId: dto.projectId,
      assigneeId: dto.assigneeId ?? null,
      status: dto.status,
    });

    return await this.taskRepository.save(task); // save 메서드는 DB 반영함. 즉, sql이 실행되는 구간
  }

  public async findOne(id: string): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { id },
    });

    // 서비스에서 도메인 예외로 변환
    if (!task) {
      throw new NotFoundException('Task를 찾을 수 없습니다.');
    }

    return task;
  }
  // 쿼리 파라미터를 통해 페이지네이션과 필터 구현
  public async findByProject(dto: FindTasksDto): Promise<Task[]> {
    const page = dto.page ?? 1;
    const limit = dto.limit ?? 1;
    const offset = (page - 1) * limit;

    if (!dto.projectId) {
      throw new BadRequestException('projectId는 필수 입력 사항입니다.');
    }

    // 페이지네이션
    const query = this.taskRepository
      .createQueryBuilder('task')
      .where('task.projectId = :projectId', { projectId: dto.projectId })
      .skip(offset)
      .take(limit);

    // 필터
    if (dto.status) {
      query.andWhere('task.status = :status', { status: dto.status });
    }

    query.orderBy('task.createdAt', 'DESC');

    return await query.getMany();
  }
}
