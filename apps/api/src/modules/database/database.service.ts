import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseService.name);
  constructor(
    @InjectConnection()
    private readonly sequelize: Sequelize,
  ) {}

  async onModuleInit(): Promise<void> {
    try {
      await this.sequelize.authenticate();

      this.logger.log('Database connection established successfully');
    } catch (error) {
      this.logger.error('Unable to connect to database', error);

      throw error;
    }
  }
}
