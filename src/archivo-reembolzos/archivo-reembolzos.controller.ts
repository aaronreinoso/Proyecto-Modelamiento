import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ArchivoReembolzosService } from './archivo-reembolzos.service';
import { CreateArchivoReembolzoDto } from './dto/create-archivo-reembolzo.dto';
import { UpdateArchivoReembolzoDto } from './dto/update-archivo-reembolzo.dto';

@Controller('archivo-reembolzos')
export class ArchivoReembolzosController {
  constructor(private readonly archivoReembolzosService: ArchivoReembolzosService) {}

  @Post()
  create(@Body() createArchivoReembolzoDto: CreateArchivoReembolzoDto) {
    return this.archivoReembolzosService.create(createArchivoReembolzoDto);
  }

  @Get()
  findAll() {
    return this.archivoReembolzosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.archivoReembolzosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateArchivoReembolzoDto: UpdateArchivoReembolzoDto) {
    return this.archivoReembolzosService.update(+id, updateArchivoReembolzoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.archivoReembolzosService.remove(+id);
  }
}
