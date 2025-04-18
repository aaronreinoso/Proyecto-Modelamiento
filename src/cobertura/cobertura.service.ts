import { Injectable } from '@nestjs/common';
import { CreateCoberturaDto } from './dto/create-cobertura.dto';
import { UpdateCoberturaDto } from './dto/update-cobertura.dto';

@Injectable()
export class CoberturaService {
  crearCobertura(createCoberturaDto: CreateCoberturaDto) {
    return 'This action adds a new cobertura';
  }

  obtenerCobertura() {
    return `This action returns all cobertura`;
  }

  obtenerCoberturaPorId(id: number) {
    return `This action returns a #${id} cobertura`;
  }

  update(id: number, updateCoberturaDto: UpdateCoberturaDto) {
    return `This action updates a #${id} cobertura`;
  }

  remove(id: number) {
    return `This action removes a #${id} cobertura`;
  }
}
