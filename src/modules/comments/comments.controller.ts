import { Controller, Get, Post, Body, Param, HttpStatus } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CommentEntity } from './entities/comment.entity';

@ApiTags('comments')
@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  @ApiOperation({ summary: 'Add a comment to a ticket' })
  @ApiResponse({ status: HttpStatus.CREATED, description: 'Comment created', type: CommentEntity })
  @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'Ticket not found' })
  create(@Body() createCommentDto: CreateCommentDto) {
    return this.commentsService.create(createCommentDto);
  }

  @Get('ticket/:ticketId')
  @ApiOperation({ summary: 'Get all comments for a specific ticket' })
  @ApiResponse({ status: HttpStatus.OK, description: 'List of comments', type: [CommentEntity] })
  findByTicket(@Param('ticketId') ticketId: string) {
    return this.commentsService.findByTicket(ticketId);
  }
}
