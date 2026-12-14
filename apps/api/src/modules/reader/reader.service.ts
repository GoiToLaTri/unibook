import { Injectable } from '@nestjs/common';
import { CreateReaderDto } from './dto/create-reader.dto.js';

@Injectable()
export class ReaderService {
  createReader(createReaderDto: CreateReaderDto) {
    // Logic to handle the creation of a reader
    return { message: 'Reader created successfully', data: createReaderDto };
  }
}
