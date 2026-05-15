import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateTicketDto {
  @ApiProperty({ example: 'Login Issue', description: 'Title of the ticket' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'I cannot login to my account since yesterday', description: 'Detailed description' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'uuid-of-creator', description: 'ID of the user creating the ticket' })
  @IsUUID()
  @IsNotEmpty()
  creatorId: string;

  @ApiPropertyOptional({ example: 'uuid-of-assignee', description: 'Optional ID of the support agent assigned to the ticket' })
  @IsUUID()
  @IsOptional()
  assigneeId?: string;
}
