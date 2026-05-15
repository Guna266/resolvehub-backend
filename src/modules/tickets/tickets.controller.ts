import { Controller, Get, Post, Body, Patch, Param, Query, HttpStatus } from '@nestjs/common';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { TicketQueryDto } from './dto/ticket-query.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TicketEntity } from './entities/ticket.entity';

@ApiTags('tickets')
@Controller('tickets')
export class TicketsController {
  constructor(private readonly ticketsService: TicketsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new ticket' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Ticket created', type: TicketEntity })
  create(@Body() createTicketDto: CreateTicketDto) {
    return this.ticketsService.create(createTicketDto);
  }

  @Get()
  @ApiOperation({ summary: 'List tickets with pagination and filtering' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of tickets' })
  findAll(@Query() query: TicketQueryDto) {
    return this.ticketsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific ticket' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Ticket details', type: TicketEntity })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Ticket not found' })
  findOne(@Param('id') id: string) {
    return this.ticketsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a ticket (status, assignee, etc)' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Ticket updated', type: TicketEntity })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Ticket not found' })
  update(@Param('id') id: string, @Body() updateTicketDto: UpdateTicketDto) {
    return this.ticketsService.update(id, updateTicketDto);
  }
}
