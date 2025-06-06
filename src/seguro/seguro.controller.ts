import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SeguroService } from './seguro.service';
import { CreateSeguroDto } from './dto/create-seguro.dto';
import { UpdateSeguroDto } from './dto/update-seguro.dto';

@Controller('seguros')
export class SeguroController {
  constructor(private readonly seguroService: SeguroService) {}

  @Post('crear')
  crearSeguro(@Body() createSeguroDto: CreateSeguroDto) {
    return this.seguroService.crearSeguro(createSeguroDto);
  }

  @Get()
  obtenerSeguro() {
    return this.seguroService.obtenerSeguro();
  }

  @Get(':id')
  encontrarSeguroPorId(@Param('id') id: string) {
    return this.seguroService.encontrarSeguroPorId(id);
  }

  @Patch(':id')
  actualizarSeguro(@Param('id') id: string, @Body() updateSeguroDto: UpdateSeguroDto) {
    return this.seguroService.actualizarSeguro(id, updateSeguroDto);
  }

  @Delete(':id')
  eliminarSeguro(@Param('id') id: string) {
    return this.seguroService.eliminarSeguro(id);
  }
}
