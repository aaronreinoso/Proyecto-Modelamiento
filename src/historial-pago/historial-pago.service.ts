import { Injectable } from '@nestjs/common';
import { CreateHistorialPagoDto } from './dto/create-historial-pago.dto';
import { UpdateHistorialPagoDto } from './dto/update-historial-pago.dto';

@Injectable()
export class HistorialPagoService {
  crearHistorialDePago(createHistorialPagoDto: CreateHistorialPagoDto) {
    return 'This action adds a new historialPago';
  }

  obtenerHistorialDePago() {
    return `This action returns all historialPago`;
  }

  obtenerHistorialDePagoPorId(id: number) {
    return `This action returns a #${id} historialPago`;
  }

  update(id: number, updateHistorialPagoDto: UpdateHistorialPagoDto) {
    return `This action updates a #${id} historialPago`;
  }

  remove(id: number) {
    return `This action removes a #${id} historialPago`;
  }
}
