import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BeneficiosService } from './beneficios.service';
import { CreateBeneficioDto } from './dto/create-beneficio.dto';
import { UpdateBeneficioDto } from './dto/update-beneficio.dto';

@Controller('beneficios')
export class BeneficiosController {
  constructor(private readonly beneficiosService: BeneficiosService) {}

  @Post()
  crearBeneficio(@Body() createBeneficioDto: CreateBeneficioDto) {
    return this.beneficiosService.crearBeneficio(createBeneficioDto);
  }

  @Get()
  obtenerBeneficio() {
    return this.beneficiosService.obtenerBeneficio();
  }

  @Get(':id')
  obtenerBeneficioPorId(@Param('id') id: string) {
    return this.beneficiosService.ObtenerBeneficiosPorId(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateBeneficioDto: UpdateBeneficioDto) {
    return this.beneficiosService.update(+id, updateBeneficioDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.beneficiosService.remove(+id);
  }
}
