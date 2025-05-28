import { Injectable, Logger } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handleError';

@Injectable()
export class ClientesService {
  private readonly logger = new Logger(ClientesService.name);

  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async crearCliente(createClienteDto: CreateClienteDto) {
    try {
      const cliente = this.clienteRepository.create(createClienteDto);

      // Obtener id del cliente creado y crear usuario asociando el id del cliente

      return await this.clienteRepository.save(cliente);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  obtenerUsuarios() {
    return `This action returns all clientes`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cliente`;
  }

  async actualizarCliente(id: string, updateClienteDto: UpdateClienteDto) {
    try {
      if ('cedula' in updateClienteDto) {
        throw new Error('No se puede actualizar cédula o fecha de nacimiento');
      }
      const cliente = await this.clienteRepository.findOne({
        where: { id: id },
      });
      if (!cliente) {
        throw new Error('Cliente no encontrado');
      }

      await this.clienteRepository.update(id, updateClienteDto);

      // Retornar el cliente actualizado
      return this.clienteRepository.findOne({ where: { id: id } });
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async remove(id: string) {
    try{
      const result = await this.clienteRepository.findOne({
        where: {id}
      });
    
    if (!result) {
      throw new Error(`Cliente con ID ${id} no encontrado`);
    }
    await this.clienteRepository.remove(result);
    return {
      message: `Cliente con ID ${id} eliminado exitosamente`
    };
    }catch(error){
      handleError(error, this.logger);
    }
  }
}
