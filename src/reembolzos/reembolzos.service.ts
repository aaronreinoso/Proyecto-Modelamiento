import { Injectable } from '@nestjs/common';
import { CreateReembolzoDto } from './dto/create-reembolzo.dto';
import { UpdateReembolzoDto } from './dto/update-reembolzo.dto';

@Injectable()
export class ReembolzosService {
  create(createReembolzoDto: CreateReembolzoDto) {
    return 'This action adds a new reembolzo';
  }

  findAll() {
    return `This action returns all reembolzos`;
  }

  findOne(id: number) {
    return `This action returns a #${id} reembolzo`;
  }

  update(id: number, updateReembolzoDto: UpdateReembolzoDto) {
    return `This action updates a #${id} reembolzo`;
  }

  remove(id: number) {
    return `This action removes a #${id} reembolzo`;
  }
}
