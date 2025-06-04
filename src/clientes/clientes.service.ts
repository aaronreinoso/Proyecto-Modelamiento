import { Injectable, Logger } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handleError';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Role } from 'src/roles/entities/role.entity';

@Injectable()
export class ClientesService {
  private readonly logger = new Logger(ClientesService.name);

  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async crearCliente(createClienteDto: CreateClienteDto) {
    try {
      const { correo, contrasenia, ...clienteData } = createClienteDto;

      const rolCliente = await this.roleRepository.findOne({
        where: { nombreRol: 'Cliente' },
      });
      if (!rolCliente) {
        throw new Error('No se encontró el rol "Cliente"');
      }

      // Verificar si el correo ya está registrado
      const clienteExiste = await this.clienteRepository.findOne({
        where: { correo },
      });

      if (clienteExiste) {
        throw new Error('el correo ya esta en uso por otro cliente');
      }

      const nuevocliente = this.clienteRepository.create({
        correo,
        contrasenia,
        ...clienteData,
      });

      // Guardar el cliente
      const clienteGuardado = await this.clienteRepository.save(nuevocliente);

      //buscar como usuario
      let usuario = await this.usuarioRepository.findOne({
        where: { correo: nuevocliente.correo },
      });

      let usarioNuevo;
      if (usuario) {
        const roles = [...usuario.roles, rolCliente];
        usuario.idCliente = clienteGuardado.id;

        usuario.roles = roles;

        usarioNuevo = await this.usuarioRepository.save(usuario);
      } else {
        //crear nuevo
        const usuarioNuevo = this.usuarioRepository.create({
          correo: clienteGuardado.correo,
          contrasenia: clienteGuardado.contrasenia,
          idCliente: clienteGuardado.id,
          roles: [rolCliente],
        });
        usarioNuevo = await this.usuarioRepository.save(usuarioNuevo);
      }

      return usarioNuevo;
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerClientes() {
    try {
      const clientes = await this.clienteRepository.find({
        relations: ['segurosCliente'],
      });
      return clientes;
    } catch (error) {
      handleError(error, this.logger);
    }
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
    try {
      const result = await this.clienteRepository.findOne({
        where: { id },
      });

      if (!result) {
        throw new Error(`Cliente con ID ${id} no encontrado`);
      }
      await this.clienteRepository.remove(result);
      return {
        message: `Cliente con ID ${id} eliminado exitosamente`,
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }
}
