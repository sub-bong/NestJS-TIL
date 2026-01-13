import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsUUID, Min } from 'class-validator';
import { TaskStatus } from 'src/entities/task.entity';

/**
 * @field projectId: type - string(uuid)
 * @field status: nullable, type - TaskStatus
 * @field page: nullable, type - number(only Int), if min >== 1
 * @field limit: nullable, type - number(only Int), if min >== 1
 */
export class FindTasksDto {
  @IsUUID()
  public projectId: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  public status?: TaskStatus;

  // 쿼리 파리미터의 경우 string에서 number로 변환(@Type) @Min을 통해 n >== 1 인지 검증
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  public page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  public limit?: number;
}
