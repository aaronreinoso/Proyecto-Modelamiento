import { Module } from '@nestjs/common';
import { ArchivosSeguroService } from './archivos-seguro.service';
import { ArchivosSeguroController } from './archivos-seguro.controller';
import { Type } from 'class-transformer';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArchivosSeguro } from './entities/archivos-seguro.entity';

@Module({
  controllers: [ArchivosSeguroController],
  providers: [ArchivosSeguroService],
  imports:[TypeOrmModule.forFeature([ArchivosSeguro])],
})
export class ArchivosSeguroModule {}
