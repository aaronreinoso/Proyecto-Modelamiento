import { Injectable } from '@nestjs/common';
import { CreateArchivosSeguroDto } from './dto/create-archivos-seguro.dto';
import { UpdateArchivosSeguroDto } from './dto/update-archivos-seguro.dto';

@Injectable()
export class ArchivosSeguroService {
  create(createArchivosSeguroDto: CreateArchivosSeguroDto) {
    return 'This action adds a new archivosSeguro';
  }

  findAll() {
    return `This action returns all archivosSeguro`;
  }

  findOne(id: number) {
    return `This action returns a #${id} archivosSeguro`;
  }

  update(id: number, updateArchivosSeguroDto: UpdateArchivosSeguroDto) {
    return `This action updates a #${id} archivosSeguro`;
  }

  remove(id: number) {
    return `This action removes a #${id} archivosSeguro`;
  }
}
