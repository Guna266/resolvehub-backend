import { ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateTicketDto } from './create-ticket.dto';
import { TicketStatus } from '@prisma/client';
import { IsEnum, IsOptional } from 'class-validator';

export class UpdateTicketDto extends PartialType(CreateTicketDto) {
  @ApiPropertyOptional({ enum: TicketStatus, description: 'Status of the ticket' })
  @IsEnum(TicketStatus)
  @IsOptional()
  status?: TicketStatus;
}
