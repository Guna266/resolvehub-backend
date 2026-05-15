import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'This is my comment', description: 'Content of the comment' })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiProperty({ example: 'uuid-of-ticket', description: 'ID of the ticket' })
  @IsUUID()
  @IsNotEmpty()
  ticketId: string;

  @ApiProperty({ example: 'uuid-of-author', description: 'ID of the comment author' })
  @IsUUID()
  @IsNotEmpty()
  authorId: string;
}
