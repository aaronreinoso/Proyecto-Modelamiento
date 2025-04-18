import { Module } from '@nestjs/common';
import { HistorialPagoService } from './historial-pago.service';
import { HistorialPagoController } from './historial-pago.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HistorialPago } from './entities/historial-pago.entity';

@Module({
  controllers: [HistorialPagoController],
  providers: [HistorialPagoService],
  imports: [TypeOrmModule.forFeature([HistorialPago])], // Add your entity here, e.g., [HistorialPago]
})
export class HistorialPagoModule {}
