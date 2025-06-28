import {
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { In, Repository } from 'typeorm';
import { handleError } from 'src/utils/handleError';
import { LoginUsuarioDto } from './dto/login-usuario.dto';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { Role } from 'src/roles/entities/role.entity';

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger('UsuariosService');

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async login(loginDto: LoginUsuarioDto): Promise<{
    id: string;
    isActive: boolean;
  }> {
    const { correo, contrasenia } = loginDto;

    try {
      const user = await this.usuarioRepository.findOne({
        where: { correo },
        relations: ['roles', 'cliente'],
      });

      if (!user || user.contrasenia !== contrasenia) {
        throw new UnauthorizedException('Correo o contraseña inválidos');
      }

      return user;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      this.logger.error('Error en login de usuario', error.stack);
      throw new InternalServerErrorException(
        'Error inesperado, revisar logs en el servidor',
      );
    }
  }

  async crearUsuario(createUsuarioDto: CreateUsuarioDto) {
    try {
      const { correo, contrasenia, idRol, idCliente } = createUsuarioDto;

      const rol = await this.roleRepository.findOne({
        where: { id: idRol },
      });

      if (!rol) {
        throw new Error('Rol no encontrado');
      }

      const usuarioExistente = await this.usuarioRepository.findOne({
        where: { correo },
      });

      if (usuarioExistente) {
        throw new Error(
          'El correo electrónico ya está en uso por otro usuario',
        );
      }

      const nuevoUsuario = this.usuarioRepository.create({
        correo,
        contrasenia: contrasenia,
        roles: [rol],
      });

      if (idCliente) {
        const cliente = await this.clienteRepository.findOne({
          where: { id: idCliente },
        });

        if (!cliente) {
          throw new Error('Cliente no encontrado');
        }

        nuevoUsuario.cliente = cliente;
      }

      const usuarioGuardado = await this.usuarioRepository.save(nuevoUsuario);

      return {
        id: usuarioGuardado.id,
        correo: usuarioGuardado.correo,
        isActive: usuarioGuardado.isActive,
        roles: usuarioGuardado.roles.map((rol) => ({
          id: rol.id,
          nombreRol: rol.nombreRol,
        })),
        idCliente: usuarioGuardado.cliente?.id ?? null,
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerUsuarios() {
    try {
      const usuarios = await this.usuarioRepository.find({
        relations: ['roles', 'cliente'],
      });
      return usuarios.map((usuario) => ({
        id: usuario.id,
        correo: usuario.correo,
        contrasenia: usuario.contrasenia,
        isActive: usuario.isActive,
        roles: usuario.roles.map((rol) => ({
          id: rol.id,
          nombreRol: rol.nombreRol,
        })),
        idCliente: usuario.cliente?.id ?? null,
      }));
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  async actualizarUsuario(id: string, updateUsuarioDto: UpdateUsuarioDto) {
    try {
      const usuario = await this.usuarioRepository.findOne({
        where: { id },
        relations: ['roles', 'cliente'],
      });

      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

    const {
      correo,
      contraseniaActual,
      contraseniaNueva,
      idRol,
      idCliente,
    } = updateUsuarioDto;

    // Cambiar contraseña solo si ambos campos están presentes
    if (contraseniaActual && contraseniaNueva) {
      if (contraseniaActual !== usuario.contrasenia) {
        throw new Error('La contraseña actual es incorrecta');
      }
      usuario.contrasenia = contraseniaNueva;
    }

      // Actualizar correo si se proporciona y es diferente
      if (correo && correo !== usuario.correo) {
        const usuarioConMismoCorreo = await this.usuarioRepository.findOne({
          where: { correo },
        });

        if (usuarioConMismoCorreo && usuarioConMismoCorreo.id !== id) {
          throw new Error(
            'El correo electrónico ya está en uso por otro usuario',
          );
        }

        usuario.correo = correo;
      }

      // Actualizar rol si se proporciona
      if (idRol) {
        const nuevoRol = await this.roleRepository.findOne({
          where: { id: idRol },
        });

        if (!nuevoRol) {
          throw new Error('Rol no encontrado');
        }

        usuario.roles = [nuevoRol];
      }

      // Actualizar cliente si se proporciona
      if (idCliente !== undefined) {
        if (idCliente === null) {
          usuario.cliente = null; // desvincular
        } else {
          const cliente = await this.clienteRepository.findOne({
            where: { id: idCliente },
          });

          if (!cliente) {
            throw new Error('Cliente no encontrado');
          }

          usuario.cliente = cliente;
        }
      }

      // Guardar cambios
      const usuarioActualizado = await this.usuarioRepository.save(usuario);

      return {
        id: usuarioActualizado.id,
        correo: usuarioActualizado.correo,
        isActive: usuarioActualizado.isActive,
        roles: usuarioActualizado.roles.map((rol) => ({
          id: rol.id,
          nombreRol: rol.nombreRol,
        })),
        idCliente: usuarioActualizado.cliente?.id ?? null,
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async cambiarEstado(id: string) {
    try {
      const usuario = await this.usuarioRepository.findOne({
        where: { id: id },
      });
      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

      usuario.isActive = !usuario.isActive;
      return await this.usuarioRepository.save(usuario);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async eliminarUsuario(id: string) {
    try {
      const usuario = await this.usuarioRepository.findOne({
        where: { id: id },
      });
      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

      // Eliminar el usuario
      await this.usuarioRepository.remove(usuario);
      return { message: 'Usuario eliminado correctamente' };
    } catch (error) {
      handleError(error, this.logger);
    }
  }
}
