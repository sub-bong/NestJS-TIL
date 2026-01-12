import { IsEnum, IsOptional, IsString, IsUUID, Length } from 'class-validator';
import { TaskStatus } from 'src/entities/task.entity';

/**
 * @description 실행 시 방어 로직으로, Task DTO를 기준으로 요청을 차단
 * @field title: 문자열 1~100 길이까지 허용
 * @field description: 옵셔널, 문자열 0~500 길이까지 허용
 * @field projectId: uuid
 * @field assigneeId: 옵셔널, uuid
 * @field status: 옵셔널, enum(TaskStatus)
 */
export class CreateTaskDto {
  @IsString()
  @Length(1, 100)
  public title: string;

  @IsOptional()
  @IsString()
  @Length(0, 500)
  public description?: string;

  @IsUUID()
  public projectId: string;

  @IsOptional()
  @IsUUID()
  public assigneeId?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  public status?: TaskStatus;
}
