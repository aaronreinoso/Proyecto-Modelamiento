import { Module } from '@nestjs/common';
import { HistorialPagoService } from './historial-pago.service';
import { HistorialPagoController } from './historial-pago.controller';

@Module({
  controllers: [HistorialPagoController],
  providers: [HistorialPagoService],
})
export class HistorialPagoModule {}
