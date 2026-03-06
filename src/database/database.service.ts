import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService
  implements OnModuleInit, OnModuleDestroy
{
  private pool: Pool;

   onModuleInit() {
    this.pool = new Pool({
      connectionString: process.env.DB_URL,
      ssl: {
        rejectUnauthorized: false, // konieczne dla Supabase
      },
    });

    this.pool.query('SELECT 1')
      .then(() => console.log('✅ PostgreSQL connected'))
      .catch(err => console.error('❌ PostgreSQL connection error', err));

  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  async checkConnection() {
    const result = await this.pool.query('SELECT now()');
    return result.rows[0];
  }
}
