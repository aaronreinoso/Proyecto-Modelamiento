import { Injectable } from '@nestjs/common';
import { CreateSeguroDto } from './dto/create-seguro.dto';
import { UpdateSeguroDto } from './dto/update-seguro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seguro } from './entities/seguro.entity';


@Injectable()
export class SeguroService {
   constructor(
  @InjectRepository(Seguro)
    private readonly SeguroServiceRepository  : Repository<Seguro>,
    ) { }
  async crearSeguro(createSeguroDto: CreateSeguroDto) {
    const seguro = this.SeguroServiceRepository.create(createSeguroDto);
    return await this.SeguroServiceRepository.save(seguro);
  }
  

  async obtenerSeguro() {
    return await this.SeguroServiceRepository.find();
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
