import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ArchivosSeguroService } from './archivos-seguro.service';
import { CreateArchivosSeguroDto } from './dto/create-archivos-seguro.dto';
import { UpdateArchivosSeguroDto } from './dto/update-archivos-seguro.dto';

@Controller('archivos-seguro')
export class ArchivosSeguroController {
  constructor(private readonly archivosSeguroService: ArchivosSeguroService) {}

  @Post()
  create(@Body() createArchivosSeguroDto: CreateArchivosSeguroDto) {
    return this.archivosSeguroService.create(createArchivosSeguroDto);
  }

  @Get()
  findAll() {
    return this.archivosSeguroService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.archivosSeguroService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateArchivosSeguroDto: UpdateArchivosSeguroDto) {
    return this.archivosSeguroService.update(+id, updateArchivosSeguroDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.archivosSeguroService.remove(+id);
  }
}
