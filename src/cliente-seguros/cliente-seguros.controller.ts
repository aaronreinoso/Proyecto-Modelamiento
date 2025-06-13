import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ClienteSegurosService } from './cliente-seguros.service';
import { CreateClienteSeguroDto } from './dto/create-cliente-seguro.dto';
import { UpdateClienteSeguroDto } from './dto/update-cliente-seguro.dto';
import { ClienteSeguro } from './entities/cliente-seguro.entity';

@Controller('cliente-seguros')
export class ClienteSegurosController {
  constructor(private readonly clienteSegurosService: ClienteSegurosService) { }

  @Post('asignar')
  async asignalSeguroACliente(
    @Body() createClienteSeguroDto: CreateClienteSeguroDto,
  ): Promise<ClienteSeguro> {
    const clienteSeguro =
      await this.clienteSegurosService.asignarSeguroACliente(
        createClienteSeguroDto,
      );
    if (!clienteSeguro) {
      throw new Error('Failed to assign seguro to cliente');
    }

    return clienteSeguro;
  }

  @Get('obtenerArchivos/:idClienteSeguro')
  obtenerArchivos(@Param('idClienteSeguro') idClienteSeguro: string) {
    return this.clienteSegurosService.obtenerArchivos(idClienteSeguro);
  }

  @Get()
  findAll() {
    return this.clienteSegurosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clienteSegurosService.obtenerClienteSeguro(id);
  }

  @Patch('option/:idClienteSeguro')
  option(
    @Param('idClienteSeguro') idClienteSeguro: string,
  ) {
    return this.clienteSegurosService.cambiarOption(idClienteSeguro);
  }

  @Patch('firmar/:idClienteSeguro')
  firmar(
    @Param('idClienteSeguro') idClienteSeguro: string,
    @Body('imagenFirma') imagenFirma: string,
  ) {
    return this.clienteSegurosService.firmar(idClienteSeguro, imagenFirma);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateClienteSeguroDto: UpdateClienteSeguroDto,
  ) {
    return this.clienteSegurosService.update(+id, updateClienteSeguroDto);
  }

  //actualizar el estado de los archivos subidos
  @Patch('actualizarEstadoArchivos/:idClienteSeguro')
  actualizarEstadoArchivos(
    @Param('idClienteSeguro') idClienteSeguro: string,
    @Body('estado') estado: boolean,
  ) {
    return this.clienteSegurosService.actualizarEstadoArchivos(
      idClienteSeguro,
      estado,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clienteSegurosService.remove(id);
  }
}
