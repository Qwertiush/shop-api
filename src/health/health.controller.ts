import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Controller('health')
export class HealthController {
  constructor(private readonly db: DatabaseService) {}

  @Get('db')
  async checkDb() {
    const result = await this.db.checkConnection();
    return {
      status: 'ok',
      dbTime: result.now,
    };
  }
}
