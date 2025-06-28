import { Module } from '@nestjs/common';
import { ReportesService } from './reportes.service';
import { ReportesController } from './reportes.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reporte } from './entities/reporte.entity';
import { Reembolzo } from 'src/reembolzos/entities/reembolzo.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';

@Module({
  controllers: [ReportesController],
  providers: [ReportesService],
  imports:[TypeOrmModule.forFeature([Reporte, Reembolzo, ClienteSeguro, Seguro ])],
})
export class ReportesModule {}
