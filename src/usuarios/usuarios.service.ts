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
        relations: ['roles'],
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
      const { correo, contrasenia, idRol } = createUsuarioDto;

      const rolesEntity = await this.roleRepository.findOne({
        where: { id: In([idRol]) },
      });

      if (!rolesEntity) {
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
        contrasenia,
        roles: [rolesEntity],
      });

      if (createUsuarioDto.idCliente) {
        const cliente = await this.clienteRepository.findOne({
          where: { id: createUsuarioDto.idCliente },
        });
        if (!cliente) {
          throw new Error('Cliente no encontrado');
        }
        nuevoUsuario.idCliente = cliente.id;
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
        idCliente: usuarioGuardado.idCliente,
      };
    } catch (error) {
      handleError(error, this.logger);
      throw new Error('Error al crear usuario: ' + error.message);
    }
  }

  async obtenerUsuarios() {
    try {
      const usuarios = await this.usuarioRepository.find({
        relations: ['roles'],
      });
      return [...usuarios].map((usuario) => ({
        id: usuario.id,
        correo: usuario.correo,
        isActive: usuario.isActive,
        roles: usuario.roles.map((rol) => ({
          id: rol.id,
          nombreRol: rol.nombreRol,
        })),
        idCliente: usuario.idCliente,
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
      // Buscar el usuario con sus relaciones de roles
      const usuario = await this.usuarioRepository.findOne({
        where: { id },
        relations: ['roles'], // Cambiado de 'rolesUsuario' a 'roles'
      });

      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

      // Actualizar contraseña si se proporciona
      if (updateUsuarioDto.contrasenia) {
        usuario.contrasenia = updateUsuarioDto.contrasenia;
      }

      // Actualizar correo si se proporciona y es diferente
      if (
        updateUsuarioDto.correo &&
        updateUsuarioDto.correo !== usuario.correo
      ) {
        const usuarioConMismoCorreo = await this.usuarioRepository.findOne({
          where: { correo: updateUsuarioDto.correo },
        });
        if (usuarioConMismoCorreo && usuarioConMismoCorreo.id !== id) {
          throw new Error(
            'El correo electrónico ya está en uso por otro usuario',
          );
        }
        usuario.correo = updateUsuarioDto.correo;
      }

      // Actualizar roles si se proporciona idRol
      if (updateUsuarioDto.idRol) {
        // Buscar el nuevo rol
        const nuevoRol = await this.roleRepository.findOne({
          where: { id: updateUsuarioDto.idRol },
        });

        if (!nuevoRol) {
          throw new Error('Rol no encontrado');
        }

        // Reemplazar todos los roles existentes por el nuevo rol
        usuario.roles = [nuevoRol];
      }

      // Guardar los cambios
      await this.usuarioRepository.save(usuario);

      // Vuelve a cargar el usuario con las relaciones actualizadas
      const usuarioActualizado = await this.usuarioRepository.findOne({
        where: { id },
        relations: ['roles'],
      });

      return usuarioActualizado
        ? {
            id: usuarioActualizado.id,
            correo: usuarioActualizado.correo,
            roles: usuarioActualizado.roles.map((rol) => ({
              id: rol.id,
              nombreRol: rol.nombreRol,
            })),
            idCliente: usuarioActualizado.idCliente,
            isActive: usuarioActualizado.isActive,
          }
        : null;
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
