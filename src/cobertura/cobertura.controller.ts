import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CoberturaService } from './cobertura.service';
import { CreateCoberturaDto } from './dto/create-cobertura.dto';
import { UpdateCoberturaDto } from './dto/update-cobertura.dto';

@Controller('cobertura')
export class CoberturaController {
  constructor(private readonly coberturaService: CoberturaService) {}

  @Post()
  crearCobertura(@Body() createCoberturaDto: CreateCoberturaDto) {
    return this.coberturaService.crearCobertura(createCoberturaDto);
  }

  @Get()
  ObtenerCobertura() {
    return this.coberturaService.obtenerCobertura();
  }

  @Get(':id')
  ObtenerCoberturaPorId(@Param('id') id: string) {
    return this.coberturaService.obtenerCoberturaPorId(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCoberturaDto: UpdateCoberturaDto) {
    return this.coberturaService.update(+id, updateCoberturaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.coberturaService.remove(+id);
  }
}
