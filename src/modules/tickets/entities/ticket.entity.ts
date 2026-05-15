import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TicketStatus, Ticket } from '@prisma/client';

export class TicketEntity implements Ticket {
  @ApiProperty({ example: 'uuid...' })
  id: string;

  @ApiProperty({ example: 'Login Issue' })
  title: string;

  @ApiProperty({ example: 'Detailed description' })
  description: string;

  @ApiProperty({ enum: TicketStatus, example: TicketStatus.OPEN })
  status: TicketStatus;

  @ApiProperty({ example: 'uuid-creator' })
  creatorId: string;

  @ApiPropertyOptional({ example: 'uuid-assignee', nullable: true })
  assigneeId: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
