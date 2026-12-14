import { Module } from '@nestjs/common';
import { ReaderController } from './reader.controller.js';

@Module({
  controllers: [ReaderController],
  providers: [],
})
export class ReaderModule {}
