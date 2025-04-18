import { Injectable } from '@nestjs/common';
import { CreateHistorialPagoDto } from './dto/create-historial-pago.dto';
import { UpdateHistorialPagoDto } from './dto/update-historial-pago.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { HistorialPago } from './entities/historial-pago.entity';

@Injectable()
export class HistorialPagoService {
  constructor(
  @InjectRepository(HistorialPago)
  private readonly  historialPagoRepository: Repository<HistorialPago>,
  ) { }
     
  async crearHistorialDePago(createHistorialPagoDto: CreateHistorialPagoDto) {
    const historialPago = this.historialPagoRepository.create(createHistorialPagoDto);
    return await this.historialPagoRepository.save(createHistorialPagoDto);
  }

  async obtenerHistorialDePago() {
    return await this.historialPagoRepository.find();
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
