import { Injectable } from '@nestjs/common';
import { CreateArchivoReembolzoDto } from './dto/create-archivo-reembolzo.dto';
import { UpdateArchivoReembolzoDto } from './dto/update-archivo-reembolzo.dto';

@Injectable()
export class ArchivoReembolzosService {
  create(createArchivoReembolzoDto: CreateArchivoReembolzoDto) {
    return 'This action adds a new archivoReembolzo';
  }

  findAll() {
    return `This action returns all archivoReembolzos`;
  }

  findOne(id: number) {
    return `This action returns a #${id} archivoReembolzo`;
  }

  update(id: number, updateArchivoReembolzoDto: UpdateArchivoReembolzoDto) {
    return `This action updates a #${id} archivoReembolzo`;
  }

  remove(id: number) {
    return `This action removes a #${id} archivoReembolzo`;
  }
}
