import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { HealthModule } from './health/health.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Product } from './products/product.entity';
import { ProductModule } from './products/products.module';
import { MenuModule } from './menu/menu.module';

//powershell
//Start-Service -Name postgresql-x64-18
//Stop-Service -Name postgresql-x64-18

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        url: process.env.DB_URL,
        autoLoadEntities: true,
        synchronize: false,
      })
    }),
    DatabaseModule,
    HealthModule,
    ProductModule,
    MenuModule
  ],
  controllers: [AppController],
  providers: [AppService],
})

export class AppModule {}
