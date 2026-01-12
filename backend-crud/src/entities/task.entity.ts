import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Project } from './project.entity';
import { User } from './user.entity';
import { Comment } from './comment.entity';

export enum TaskStatus {
  TODO = 'TODO',
  DOING = 'DOING',
  DONE = 'DONE',
}

@Entity({ name: 'tasks' })
export class Task {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ type: 'varchar' })
  public title: string;

  @Column({ type: 'varchar', nullable: true })
  public description: string | null;

  @Column({ type: 'varchar', default: TaskStatus.TODO })
  public status: TaskStatus;

  @Index()
  @Column({ type: 'uuid' })
  public projectId: string;

  @ManyToOne(() => Project, (p) => p.tasks, { onDelete: 'CASCADE' })
  public project: Project;

  @Index()
  @Column({ type: 'uuid', nullable: true })
  public assigneeId: string | null;

  @ManyToOne(() => User, (u) => u.tasks, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  public assignee: User | null;

  @OneToMany(() => Comment, (c) => c.task)
  public comments: Comment[];

  @CreateDateColumn()
  public createdAt: Date;

  @UpdateDateColumn()
  public updatedAt: Date;
}
