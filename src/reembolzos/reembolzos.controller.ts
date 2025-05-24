import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ReembolzosService } from './reembolzos.service';
import { CreateReembolzoDto } from './dto/create-reembolzo.dto';
import { UpdateReembolzoDto } from './dto/update-reembolzo.dto';

@Controller('reembolzos')
export class ReembolzosController {
  constructor(private readonly reembolzosService: ReembolzosService) {}

  @Post()
  create(@Body() createReembolzoDto: CreateReembolzoDto) {
    return this.reembolzosService.create(createReembolzoDto);
  }

  @Get()
  findAll() {
    return this.reembolzosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reembolzosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReembolzoDto: UpdateReembolzoDto) {
    return this.reembolzosService.update(+id, updateReembolzoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reembolzosService.remove(+id);
  }
}
