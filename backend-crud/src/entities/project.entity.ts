import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { User } from './user.entity';
import { Task } from './task.entity';

@Entity({ name: 'projects' })
@Unique('uq_projects_owner_name', ['ownerId', 'name'])
export class Project {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ type: 'varchar' })
  public name: string;

  @Index()
  @Column({ type: 'uuid' })
  public ownerId: string;

  @ManyToOne(() => User, (u) => u.projects, { onDelete: 'RESTRICT' })
  public owner: User;

  @OneToMany(() => Task, (t) => t.project)
  public tasks: Task[];

  @CreateDateColumn()
  public createdAt: Date;

  @UpdateDateColumn()
  public updatedAt: Date;
}
