import { Injectable } from '@nestjs/common';
import { CreateBeneficioDto } from './dto/create-beneficio.dto';
import { UpdateBeneficioDto } from './dto/update-beneficio.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Beneficio } from './entities/beneficio.entity';
import { NotFoundException } from '@nestjs/common';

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

  async obtenerBeneficio(): Promise<Beneficio[]> {
  try {
    const beneficios = await this.beneficioRepository.find();
    return beneficios;
  } catch (error) {
    throw new Error(`Error al obtener los beneficios: ${error.message}`);
  }
}


  async obtenerBeneficioPorId(id: string): Promise<Beneficio> {
  try {
    const beneficio = await this.beneficioRepository.findOne({ where: { id } });

    if (!beneficio) {
      throw new NotFoundException(`No se encontró un beneficio con ID: ${id}`);
    }

    return beneficio;
  } catch (error) {
    throw error;
  }
}

  update(id: number, updateBeneficioDto: UpdateBeneficioDto) {
    return `This action updates a #${id} beneficio`;
  }

  remove(id: number) {
    return `This action removes a #${id} beneficio`;
  }
}
