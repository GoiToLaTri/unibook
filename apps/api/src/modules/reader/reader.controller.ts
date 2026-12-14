import { Body, Controller, Post, Res } from '@nestjs/common';
import { CreateReaderDto } from './dto/create-reader.dto.js';
import { ReaderService } from './reader.service.js';
import { ApiResponse } from '@repo/shared';
import { type Request } from 'express';

@Controller('readers')
export class ReaderController {
  constructor(private readonly readerService: ReaderService) {}
  @Post()
  createReader(
    @Body() createReaderDto: CreateReaderDto,
    @Res() request: Request,
  ): ApiResponse<{
    message: string;
    data: CreateReaderDto;
  }> {
    // Logic to handle the creation of a reader
    const response = new ApiResponse(
      201,
      'Reader created successfully',
      new Date().toISOString(),
      request.path,
      this.readerService.createReader(createReaderDto),
    );
    return response;
  }
}
