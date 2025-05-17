import { Module } from '@nestjs/common';
import { ArchivoReembolzosService } from './archivo-reembolzos.service';
import { ArchivoReembolzosController } from './archivo-reembolzos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArchivoReembolzo } from './entities/archivo-reembolzo.entity';

@Module({
  controllers: [ArchivoReembolzosController],
  providers: [ArchivoReembolzosService],
  imports: [TypeOrmModule.forFeature([ArchivoReembolzo])],
})
export class ArchivoReembolzosModule {}
