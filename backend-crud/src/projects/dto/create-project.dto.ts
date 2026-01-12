import { IsString, IsUUID, Length } from 'class-validator';

export class CreateProjectDto {
  @IsString()
  @Length(1, 60)
  public name: string;

  @IsUUID()
  public ownerId: string;
}
