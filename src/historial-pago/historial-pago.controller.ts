import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { HistorialPagoService } from './historial-pago.service';
import { CreateHistorialPagoDto } from './dto/create-historial-pago.dto';
import { UpdateHistorialPagoDto } from './dto/update-historial-pago.dto';

@Controller('historial-pago')
export class HistorialPagoController {
  constructor(private readonly historialPagoService: HistorialPagoService) {}

  @Post()
  crearHistorialDePago(@Body() createHistorialPagoDto: CreateHistorialPagoDto) {
    return this.historialPagoService.crearHistorialDePago(createHistorialPagoDto);
  }

  @Get()
  obtenerHistorialDePago() {
    return this.historialPagoService.obtenerHistorialDePago();
  }

  @Get(':id')
  obtenerHistorialDePagoPorId(@Param('id') id: string) {
    return this.historialPagoService.obtenerHistorialDePagoPorId(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateHistorialPagoDto: UpdateHistorialPagoDto) {
    return this.historialPagoService.update(+id, updateHistorialPagoDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.historialPagoService.remove(+id);
  }
}
