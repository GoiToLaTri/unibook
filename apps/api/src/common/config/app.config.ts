export class AppConfig {
  private DATABASE_URL: string;

  constructor() {
    this.DATABASE_URL = process.env.DATABASE_URL || '';
  }

  getDatabaseUrl(): string {
    return this.DATABASE_URL;
  }
}
