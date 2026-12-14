import { CreateReaderDto } from '../dto/index.js';
import { Reader } from '../types/index.js';

export interface ReaderMapper {
  toDto(reader: Reader): CreateReaderDto;
  toEntity(readerDto: CreateReaderDto): Promise<Reader>;
  toResponse(reader: Reader): Omit<Reader, 'provider' | 'role'>;
}

export class ReaderMapperImpl implements ReaderMapper {
  toDto(reader: Reader): CreateReaderDto {
    return {
      email: reader.email,
      displayName: reader.displayName,
      provider: reader.provider,
      role: reader.role,
      username: '',
      password: '',
    };
  }

  async toEntity(readerDto: CreateReaderDto): Promise<Reader> {
    const now = new Date().toISOString();
    const { customAlphabet } = await import('nanoid');
    const nanoid = customAlphabet('1234567890abcdefghijklmnopqrstuvwxyz', 21);

    return {
      id: nanoid(),
      email: readerDto.email || '',
      displayName: readerDto.displayName,
      provider: readerDto.provider,
      role: readerDto.role,
      createdAt: now,
      updatedAt: now,
    };
  }

  toResponse(reader: Reader): Omit<Reader, 'provider' | 'role'> {
    const { ...response } = reader;
    return response;
  }
}
