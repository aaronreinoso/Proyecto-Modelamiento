import { Injectable } from '@nestjs/common';
import { CreateTipoSeguroDto } from './dto/create-tipo-seguro.dto';
import { UpdateTipoSeguroDto } from './dto/update-tipo-seguro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TipoSeguro } from './entities/tipo-seguro.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TipoSeguroService {
  constructor(
    @InjectRepository(TipoSeguro)
    private readonly tipoSeguroRepository: Repository<TipoSeguro>,
  ) {}
  create(createTipoSeguroDto: CreateTipoSeguroDto) {
    return 'This action adds a new tipoSeguro';
  }

  async obtenerTiposSeguro() {
    const tiposSeguro = await this.tipoSeguroRepository.find({
      relations: ['beneficios', 'coberturas'],
    });
    return tiposSeguro;
  }

  async obtenerTodosConRelaciones() {
  return this.tipoSeguroRepository.find({
    relations: ['coberturas', 'beneficios'],
  });
}

  findOne(id: number) {
    return `This action returns a #${id} tipoSeguro`;
  }

  update(id: number, updateTipoSeguroDto: UpdateTipoSeguroDto) {
    return `This action updates a #${id} tipoSeguro`;
  }

  remove(id: number) {
    return `This action removes a #${id} tipoSeguro`;
  }
}
