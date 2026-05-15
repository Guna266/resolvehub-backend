import { ApiProperty } from '@nestjs/swagger';
import { Comment } from '@prisma/client';

export class CommentEntity implements Comment {
  @ApiProperty({ example: 'uuid...' })
  id: string;

  @ApiProperty({ example: 'This is my comment' })
  content: string;

  @ApiProperty({ example: 'uuid-ticket' })
  ticketId: string;

  @ApiProperty({ example: 'uuid-author' })
  authorId: string;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
