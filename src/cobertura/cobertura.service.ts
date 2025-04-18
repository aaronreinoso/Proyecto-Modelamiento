import { Injectable } from '@nestjs/common';
import { CreateCoberturaDto } from './dto/create-cobertura.dto';
import { UpdateCoberturaDto } from './dto/update-cobertura.dto';
import { Cobertura } from './entities/cobertura.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()

export class CoberturaService {
   constructor(
      @InjectRepository(Cobertura)
      private readonly  coberturaRepository: Repository<Cobertura>,
    ) { }
  async crearCobertura(createCoberturaDto: CreateCoberturaDto) {
    const cobertura = this.coberturaRepository.create(createCoberturaDto);
    return await this.coberturaRepository.save(cobertura);  }

  async obtenerCobertura() {
    return await this.coberturaRepository.find();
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
