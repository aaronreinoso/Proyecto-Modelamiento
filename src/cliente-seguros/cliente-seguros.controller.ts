import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  HttpException,
} from '@nestjs/common';
import { ClienteSegurosService } from './cliente-seguros.service';
import { CreateClienteSeguroDto } from './dto/create-cliente-seguro.dto';
import { UpdateClienteSeguroDto } from './dto/update-cliente-seguro.dto';
import { ClienteSeguro } from './entities/cliente-seguro.entity';

@Controller('cliente-seguros')
export class ClienteSegurosController {
  constructor(private readonly clienteSegurosService: ClienteSegurosService) {}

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

  @Get('obtenerContrato/:idClienteSeguro')
  obtenerClienteSeguro(@Param('idClienteSeguro') idClienteSeguro: string) {
    return this.clienteSegurosService.obtenerContrato(idClienteSeguro);
  }

  @Get()
  findAll() {
    return this.clienteSegurosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.clienteSegurosService.obtenerClienteSeguro(id);
  }

// Endpoint para aprobar/rechazar archivos (AGENTE)
  @Patch('aprobar-archivos/:id')
  async aprobarArchivos(
    @Param('id') id: string,
    @Body() body: { estado: boolean }
  ) {
    try {
      const result = await this.clienteSegurosService.actualizarEstadoArchivos(id, body.estado);
            if(!result) throw new Error('')

      return {
        statusCode: HttpStatus.OK,
        message: result.message,
      };
    } catch (error) {
      throw new HttpException(
        error.message || 'Error al actualizar estado de archivos',
        HttpStatus.BAD_REQUEST
      );
    }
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
  
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.clienteSegurosService.remove(id);
  }
}
