import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from 'src/entities/task.entity';

/**
 * forFeature([Task])는 현재 모듈 파일에서 TaskRepository 사용하겠다는 선언. Repository<Task>를 주입 가능하게 만듬. 결론적으로 특정 엔티티의 Repository를 이 모듈 스코프로 등록하는 역할
 */
@Module({
  imports: [TypeOrmModule.forFeature([Task])],
  controllers: [TasksController],
  providers: [TasksService],
})
export class TasksModule {}
