import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClienteSegurosService } from './cliente-seguros.service';
import { CreateClienteSeguroDto } from './dto/create-cliente-seguro.dto';
import { UpdateClienteSeguroDto } from './dto/update-cliente-seguro.dto';

@Controller('cliente-seguros')
export class ClienteSegurosController {
  constructor(private readonly clienteSegurosService: ClienteSegurosService) {}

  @Post()
  create(@Body() createClienteSeguroDto: CreateClienteSeguroDto) {
    return this.clienteSegurosService.asignalSeguroACliente(createClienteSeguroDto);
  }

  @Get()
  findAll() {
    return this.clienteSegurosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clienteSegurosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClienteSeguroDto: UpdateClienteSeguroDto) {
    return this.clienteSegurosService.update(+id, updateClienteSeguroDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clienteSegurosService.remove(+id);
  }
}
