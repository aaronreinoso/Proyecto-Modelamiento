import { Injectable, Logger } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handleError';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Role } from 'src/roles/entities/role.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';
import { ClienteSegurosService } from 'src/cliente-seguros/cliente-seguros.service';
import { CreateClienteSeguroDto } from 'src/cliente-seguros/dto/create-cliente-seguro.dto';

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

    @InjectRepository(Seguro)
    private readonly seguroRepository: Repository<Seguro>,

    //importar servicio de cliente-seguro
    private readonly clienteSegurosService: ClienteSegurosService,
  ) { }

  /**
   * Crea un nuevo cliente y lo asocia a un usuario.
   * @param createClienteDto - Datos del cliente a crear.
   * @returns El usuario creado o actualizado.
   */

  /**
   * Pasos para la creación del cliente:
   * 1. Validar por cédula si el cliente ya existe.
   * 2. Validar si el correo existe en la entidad usuarios.
   * 3. Si existe el correo en la entidad usuarios, se verifica si el usuario tiene un idCliente.
   * 4. Si el usuario tiene un idCliente, se dispara un error indicando que el correo ya está en uso por otro cliente.
   * 5. Si el usuario no tiene un idCliente, se crea un nuevo cliente y se asocia al usuario.
   * 6. Si el correo no existe en la entidad usuarios, se crea un nuevo usuario con el rol de cliente.
   * 7. Se guarda el cliente y el usuario en la base de datos.
   * 8. Retorna el usuario creado o actualizado.
   */
  async crearCliente(createClienteDto: CreateClienteDto) {
    try {
      const { cedula, correo, } = createClienteDto;

      // 1. Verificar si el cliente ya existe por cédula
      const clienteExistente = await this.clienteRepository.findOne({
        where: { cedula },
      });
      if (clienteExistente) {
        throw new Error('Ya existe un cliente con esta cédula');
      }

      // 2. Verificar si el usuario ya existe por correo
      const usuarioExistente = await this.usuarioRepository.findOne({
        where: { correo },
        relations: ['roles', 'cliente'],
      });

      // 3. Obtener el rol "Cliente"
      const clienteRole = await this.roleRepository.findOne({
        where: { nombreRol: 'Cliente' },
      });
      if (!clienteRole) {
        throw new Error('No se encontró el rol de cliente');
      }

      if (usuarioExistente) {
        // 4. Si ya está asociado a un cliente, lanzar error
        if (usuarioExistente.cliente) {
          throw new Error('El correo ya está en uso por otro cliente.');
        }

        // 5. Crear cliente y asociar al usuario existente
        const nuevoCliente = this.clienteRepository.create(createClienteDto);
        await this.clienteRepository.save(nuevoCliente);

        usuarioExistente.cliente = nuevoCliente;
        usuarioExistente.roles = [...usuarioExistente.roles, clienteRole];
        await this.usuarioRepository.save(usuarioExistente);

        return { cliente: nuevoCliente, usuario: usuarioExistente };
      } else {
        // 6. Crear nuevo usuario y cliente
        const nuevoCliente = this.clienteRepository.create(createClienteDto);
        const nuevoUsuario = this.usuarioRepository.create({
          correo,
          contrasenia: cedula,
          roles: [clienteRole],
        });

        // Asignar las relaciones
        nuevoCliente.usuario = nuevoUsuario;

        // Gracias a `cascade: true` en Cliente.usuario, se guarda todo con un solo save
        await this.clienteRepository.save(nuevoCliente);

        return { cliente: nuevoCliente };
      }
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerClientes() {
    try {
      const clientes = await this.clienteRepository.find({
        relations: ['usuario', 'segurosCliente', 'segurosCliente.seguro'],
      });

      // Puedes mapear o retornar directamente, pero aquí te dejo un ejemplo de mapeo
      return clientes.map((cliente) => ({
        id: cliente.id,
        cedula: cliente.cedula,
        nombreCompleto: cliente.nombreCompleto,
        celular: cliente.celular,
        fechaNacimiento: cliente.fechaNacimiento,
        direccion: cliente.direccion,
        genero: cliente.genero,
        estadoCivil: cliente.estadoCivil,
        usuario: cliente.usuario
          ? {
            id: cliente.usuario.id,
            correo: cliente.usuario.correo,
            isActive: cliente.usuario.isActive,
            roles: cliente.usuario.roles?.map((role) => role.nombreRol),
          }
          : null,
        segurosCliente: cliente.segurosCliente.map((sc) => ({
          id: sc.id,
          archivosAprobados: sc.archivosAprobados,
          fechaInicioContrato: sc.fechaInicioContrato,
          fechaFinContrato: sc.fechaFinContrato,
          fechaProximoPago: sc.fechaProximoPago,
          firma: sc.firma, // <-- AGREGA ESTA LÍNEA

          pago: sc.pago,
          seguro: sc.seguro
            ? {
              id: sc.seguro.id,
              nombre: sc.seguro.nombre,
              tipoPago: sc.seguro.tipoPago,
              valoraPagar: sc.seguro.valoraPagar,
              duracion: sc.seguro.duracion,
            }
            : null,
        })),
      }));
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async encontrarClientePorId(id: string) {
    try {
      const cliente = await this.clienteRepository.findOne({
        where: { id: id },
        relations: ['usuario', 'segurosCliente'],
      });
      if (!cliente) {
        throw new Error(`Cliente con ID ${id} no encontrado`);
      }
      return cliente;
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async actualizarCliente(id: string, updateClienteDto: UpdateClienteDto) {
    try {
      if (
        'cedula' in updateClienteDto ||
        'fechaNacimiento' in updateClienteDto
      ) {
        throw new Error('No se puede actualizar cédula o fecha de nacimiento');
      }
      const cliente = await this.clienteRepository.findOne({
        where: { id: id },
        relations: ['usuario'],
      });
      if (!cliente) {
        throw new Error('Cliente no encontrado');
      }

      //buscar su usuario
      const usuario = await this.usuarioRepository.findOne({
        where: { id: cliente.usuario.id },
      });

      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

      const { correo, contrasenia, ...rest } = updateClienteDto;

      // Verificar si el correo ya está en uso ANTES de actualizar
      if (correo && correo !== usuario.correo) {
        const usuarioExistente = await this.usuarioRepository.findOne({
          where: { correo: correo },
          relations: ['cliente'],
        });

        if (
          usuarioExistente &&
          usuarioExistente.cliente &&
          usuarioExistente.cliente.id !== cliente.id
        ) {
          throw new Error('El correo ya está en uso por otro cliente');
        }
      }

      // Actualizar datos del cliente (si existen)
      if (Object.keys(rest).length > 0) {
        await this.clienteRepository.update(id, rest);
      }

      // Actualizar datos del usuario (si existen)
      let usuarioActualizado = false;

      if (correo && correo !== usuario.correo) {
        usuario.correo = correo;
        usuarioActualizado = true;
      }

      if (contrasenia) {
        usuario.contrasenia = contrasenia;
        usuarioActualizado = true;
      }

      // Guardar usuario solo si hubo cambios
      if (usuarioActualizado) {
        await this.usuarioRepository.save(usuario);
      }

      // Retornar el cliente actualizado
      return this.clienteRepository.findOne({
        where: { id: id },
        relations: ['usuario'],
      });
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async eliminarCliente(id: string) {
    try {
      const result = await this.clienteRepository.findOne({
        where: { id: id },
      });

      if (!result) {
        throw new Error(`Cliente no encontrado`);
      }

      //eliminar el usuario asociado al cliente
      await this.usuarioRepository.remove(result.usuario);

      //eliminar de  cliente
      await this.clienteRepository.remove(result);

      return {
        message: `Cliente con ID ${id} eliminado exitosamente`,
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async contratarSeguro(
    idCliente: string,
    idSeguro: string,
    datosContrato: {
      beneficiarios?: string[];
      preexistenciaMedica?: string[];
    },
  ) {
    try {
      const cliente = await this.clienteRepository.findOne({
        where: { id: idCliente },
        relations: ['segurosCliente', 'segurosCliente.seguro'],
      });

      if (!cliente) {
        throw new Error(`Cliente no encontrado`);
      }

      const seguro = await this.seguroRepository.findOne({
        where: { id: idSeguro },
        relations: ['tipoSeguro'],
      });
      if (!seguro) {
        throw new Error(`Seguro no encontrado`);
      }

      //fechas
      const fechaInicioContrato = new Date();
      let fechaFinContrato;
      if (seguro.tipoSeguro.nombreTipoSeguro === 'Vida') {
        //3años por defecto
        fechaFinContrato = new Date(Date.now() + 3 * 365 * 24 * 60 * 60 * 1000); // 3 años por defecto
      }
      if (seguro.tipoSeguro.nombreTipoSeguro === 'Salud') {
        fechaFinContrato = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000); // 1 año por defecto
      }

      // Verificar si el seguro ya está contratado por el cliente
      const segurosCliente = cliente.segurosCliente || [];
      const seguroExistente = segurosCliente.find(
        (seg) => seg.seguro && seg.seguro.id === seguro.id,
      );
      if (seguroExistente) {
        throw new Error(`El cliente ya tiene contratado este seguro`);
      }

      //agregar el seguro al cliente
      // creo la DTO y llamo a asignarSeguro (crea un ClienteSeguro)
      // Crear el DTO para asignar el seguro al cliente
      const createClienteSeguroDto: CreateClienteSeguroDto = {
        idCliente,
        idSeguro,
        beneficiarios: datosContrato?.beneficiarios || [], // Array vacío por defecto
        preexistenciaMedica: datosContrato?.preexistenciaMedica || [], // Objeto vacío por defecto
        pago: false, // false por defecto
        fechaFinContrato: fechaFinContrato,
        fechaInicioContrato: fechaInicioContrato,
        //3dias por defecto
        fechaProximoPago: undefined,
      };

      // Llamar al servicio de asignación de seguro
      return await this.clienteSegurosService.asignarSeguroACliente(
        createClienteSeguroDto,
      );
    } catch (error) {
      handleError(error, this.logger);
    }
  }
}
