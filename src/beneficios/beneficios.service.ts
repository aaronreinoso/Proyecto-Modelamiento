import { Injectable } from '@nestjs/common';
import { CreateBeneficioDto } from './dto/create-beneficio.dto';
import { UpdateBeneficioDto } from './dto/update-beneficio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Beneficio } from './entities/beneficio.entity';

@Injectable()
export class BeneficiosService {
  constructor(
  @InjectRepository(Beneficio)
  private readonly  beneficioRepository: Repository<Beneficio>,
) {}
  async crearBeneficio(createBeneficioDto: CreateBeneficioDto) {
    const beneficio = this.beneficioRepository.create(createBeneficioDto);
    return await this.beneficioRepository.save(createBeneficioDto);
  }

  obtenerBeneficio() {
    return this.beneficioRepository.find();
  }

  ObtenerBeneficiosPorId(id: number) {
    return `This action returns a #${id} beneficio`;
  }

  update(id: number, updateBeneficioDto: UpdateBeneficioDto) {
    return `This action updates a #${id} beneficio`;
  }

  remove(id: number) {
    return `This action removes a #${id} beneficio`;
  }
}
