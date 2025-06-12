import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { ArchivosSeguroController } from './archivos-seguro.controller';
import { ArchivosSeguroService } from './archivos-seguro.service';
import { ArchivosSeguro } from './entities/archivos-seguro.entity';

@Module({
  controllers: [ArchivosSeguroController],
  providers: [ArchivosSeguroService],
  imports: [TypeOrmModule.forFeature([ArchivosSeguro, ClienteSeguro])],
})
export class ArchivosSeguroModule {}
