import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { CreateClienteSeguroDto } from 'src/cliente-seguros/dto/create-cliente-seguro.dto';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Post()
  crearCliente(@Body() createClienteDto: CreateClienteDto) {
    return this.clientesService.crearCliente(createClienteDto);
  }

  @Post('contratarSeguro')
  contratarSeguro(@Body() createClienteSeguroDto: CreateClienteSeguroDto) {
    const { idCliente, idSeguro, ...datosContrato } = createClienteSeguroDto;

    return this.clientesService.contratarSeguro(
      idCliente,
      idSeguro,
      datosContrato,
    );
  }

  @Get()
  obtenerClientes() {
    return this.clientesService.obtenerClientes();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clientesService.encontrarClientePorId(id);
  }

  @Patch(':id')
  actualizarCliente(
    @Param('id') id: string,
    @Body() updateClienteDto: UpdateClienteDto,
  ) {
    return this.clientesService.actualizarCliente(id, updateClienteDto);
  }

  @Delete(':id')
  eliminarCliente(@Param('id') id: string) {
    return this.clientesService.eliminarCliente(id);
  }
}
