import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Task } from './task.entity';
import { User } from './user.entity';

@Entity({ name: 'comments' })
export class Comment {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ type: 'varchar' })
  public content: string;

  @Index()
  @Column({ type: 'uuid' })
  public taskId: string;

  @ManyToOne(() => Task, (t) => t.comments, { onDelete: 'CASCADE' })
  public task: Task;

  @Index()
  @Column({ type: 'uuid' })
  public authorId: string;

  @ManyToOne(() => User, (u) => u.comments, { onDelete: 'RESTRICT' })
  public author: User;

  @CreateDateColumn()
  public createdAt: Date;

  @UpdateDateColumn()
  public updatedAt: Date;
}
