import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCoberturaDto } from './dto/create-cobertura.dto';
import { UpdateCoberturaDto } from './dto/update-cobertura.dto';
import { Cobertura } from './entities/cobertura.entity';
import { handleError } from 'src/utils/handleError';

@Injectable()
export class CoberturaService {
  private readonly logger = new Logger(CoberturaService.name);

  constructor(
    @InjectRepository(Cobertura)
    private readonly coberturaRepository: Repository<Cobertura>,
  ) {}

  async crearCobertura(createCoberturaDto: CreateCoberturaDto) {
    try {
      const nuevaCobertura = this.coberturaRepository.create(createCoberturaDto);
      return await this.coberturaRepository.save(nuevaCobertura);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerCobertura() {
    try {
      return await this.coberturaRepository.find();
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerCoberturaPorId(id: number) {
  }

  async update(id: number, updateCoberturaDto: UpdateCoberturaDto) {
    
  }

  async remove(id: number) {
    
  }
}
