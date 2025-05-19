import { Injectable } from '@nestjs/common';
import { CreateSeguroDto } from './dto/create-seguro.dto';
import { UpdateSeguroDto } from './dto/update-seguro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seguro } from './entities/seguro.entity';
import { Logger } from '@nestjs/common';
import { handleError } from 'src/utils/handleError';

@Injectable()
export class SeguroService {
  private readonly logger = new Logger(SeguroService.name);
  constructor(
    @InjectRepository(Seguro)
    private readonly SeguroServiceRepository: Repository<Seguro>,
  ) {}
  async crearSeguro(createSeguroDto: CreateSeguroDto) {
    try {
      const seguro = this.SeguroServiceRepository.create(createSeguroDto);
      return await this.SeguroServiceRepository.save(seguro);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerSeguro() {
    try {
      return await this.SeguroServiceRepository.find();
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} seguro`;
  }

  update(id: number, updateSeguroDto: UpdateSeguroDto) {
    return `This action updates a #${id} seguro`;
  }

  remove(id: number) {
    return `This action removes a #${id} seguro`;
  }
}
