import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PagoService } from './pago.service';
import { CreatePagoDto } from './dto/create-pago.dto';
import { UpdatePagoDto } from './dto/update-pago.dto';

@Controller('pago')
export class PagoController {
  constructor(private readonly pagoService: PagoService) {}

  @Post()
  realizarPago(@Body() createPagoDto: CreatePagoDto) {
    return this.pagoService.realizarPago(createPagoDto);
  }

  @Get()
  obtenerTodos() {
    return this.pagoService.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: string) {
    return this.pagoService.obtenerUno(+id);
  }

  @Patch(':id')
  actualizar(@Param('id') id: string, @Body() updatePagoDto: UpdatePagoDto) {
    return this.pagoService.actualizar(+id, updatePagoDto);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.pagoService.eliminar(+id);
  }
}
