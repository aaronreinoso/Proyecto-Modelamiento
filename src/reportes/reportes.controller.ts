import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ReportesService } from './reportes.service';
import { CreateReporteDto } from './dto/create-reporte.dto';
import { UpdateReporteDto } from './dto/update-reporte.dto';

@Controller('reportes')
export class ReportesController {
  constructor(private readonly reportesService: ReportesService) { }

@Get('/contratos')
  async obtenerContratos(@Query('estado') estado: string = 'todo') {
    return await this.reportesService.obtenerContratos(estado);
  }

  @Get('/seguros')
  async obtenerSeguros(@Query('estado') estado: string = 'todo') {
    return await this.reportesService.obtenerSeguros(estado);
  }

  @Get('/reembolsos')
  async obtenerReembolsos(@Query('estado') estado: string = 'todo') {
    return await this.reportesService.obtenerReembolsos(estado);
  }

  @Get('/general')
  async obtenerReporteGeneral() {
    return await this.reportesService.obtenerReporteGeneral();
  }


  @Post()
  create(@Body() createReporteDto: CreateReporteDto) {
    return this.reportesService.create(createReporteDto);
  }

  @Get()
  findAll() {
    return this.reportesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.reportesService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateReporteDto: UpdateReporteDto) {
    return this.reportesService.update(+id, updateReporteDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.reportesService.remove(+id);
  }
}
