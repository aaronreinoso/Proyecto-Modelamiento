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
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handleError';
import { RolUsuariosService } from 'src/rol-usuarios/rol-usuarios.service';
import { LoginUsuarioDto } from './dto/login-usuario.dto';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { Role } from 'src/roles/entities/role.entity';
import { RolUsuario } from 'src/rol-usuarios/entities/rol-usuario.entity';

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger('UsuariosService');

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly rolUsuarioService: RolUsuariosService,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,

    @InjectRepository(RolUsuario)
    private readonly rolUsuarioRepository: Repository<RolUsuario>,
  ) {}

  async login(loginDto: LoginUsuarioDto): Promise<{
    id: string;
    roles: { id: string; nombreRol: string }[];
    isActive: boolean;
  }> {
    const { correo, contrasenia } = loginDto;

    try {
      // Cargamos rolesUsuario junto con la entidad Role
      const user = await this.usuarioRepository.findOne({
        where: { correo },
        relations: ['rolesUsuario', 'rolesUsuario.role'],
      });

      if (!user || user.contrasenia !== contrasenia) {
        throw new UnauthorizedException('Correo o contraseña inválidos');
      }

      // Mapeamos sólo id y nombreRol de cada role
      const roles = user.rolesUsuario.map((ru) => ({
        id: ru.role.id,
        nombreRol: ru.role.nombreRol,
      }));

      // Devolvemos únicamente id de usuario y el arreglo roles
      return {
        id: user.id,
        roles,
        isActive: user.isActive,
      };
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
      // 1. Buscar cliente existente por correo
      const cliente = await this.clienteRepository.findOne({
        where: { correo: createUsuarioDto.correo },
      });

      // 2. Crear usuario
      const usuario = this.usuarioRepository.create({
        //esto es un if corto y mas entendible
        correo: cliente ? cliente.correo : createUsuarioDto.correo,
        contrasenia: cliente
          ? cliente.contrasenia
          : createUsuarioDto.contrasenia,
        idCliente: cliente?.id,
      });

      const usuarioGuardado = await this.usuarioRepository.save(usuario);

      // 3. Asignar rol principal (del DTO)
      await this.rolUsuarioService.asignarRolAUsuario({
        idUsuario: usuarioGuardado.id,
        idRol: createUsuarioDto.idRol,
      });

      // 4. Si viene de cliente, asignar también rol 'cliente'
      if (cliente) {
        const rolCliente = await this.roleRepository.findOne({
          where: { nombreRol: 'Cliente' },
        });

        if (rolCliente) {
          await this.rolUsuarioService.asignarRolAUsuario({
            idUsuario: usuarioGuardado.id,
            idRol: rolCliente.id,
          });
        }
      }

      const rolesUsuario = await this.rolUsuarioRepository.find({
        where: { usuario: { id: usuarioGuardado.id } },
        relations: ['role'],
      });

      // 5. Retornar respuesta sin contraseña
      const { contrasenia, ...result } = usuarioGuardado;
      return {
        id: result.id,
        correo: result.correo,
        rol: rolesUsuario.length > 0 ? rolesUsuario[0].role : null,
        idCliente: result.idCliente,
        isActive: result.isActive,
      };
    } catch (error) {
      handleError(error, this.logger);
      throw new Error('Error al crear usuario: ' + error.message);
    }
  }

  async obtenerUsuarios() {
    try {
      const usuarios = await this.usuarioRepository.find({
        relations: ['rolesUsuario', 'rolesUsuario.role'],
      });

      return usuarios.map((usuario) => ({
        id: usuario.id,
        correo: usuario.correo,
        rol: usuario.rolesUsuario[0].role,
        isActive: usuario.isActive,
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
        relations: ['rolesUsuario', 'rolesUsuario.role'],
      });

      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

      if (updateUsuarioDto.contrasenia) {
        usuario.contrasenia = updateUsuarioDto.contrasenia;
      }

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

      if (updateUsuarioDto.idRol) {
        if (usuario.rolesUsuario && usuario.rolesUsuario.length > 0) {
          await this.rolUsuarioService.actualizarRolUsuario(usuario.id, {
            idRol: updateUsuarioDto.idRol,
          });
        }
      }

      await this.usuarioRepository.save(usuario);

      // Vuelve a cargar el usuario con las relaciones actualizadas para obtener el nuevo rol
      const usuarioActualizado = await this.usuarioRepository.findOne({
        where: { id },
        relations: ['rolesUsuario', 'rolesUsuario.role'],
      });

      return usuarioActualizado
        ? {
            id: usuarioActualizado.id,
            correo: usuarioActualizado.correo,
            rol:
              usuarioActualizado.rolesUsuario.length > 0
                ? usuarioActualizado.rolesUsuario[0].role
                : null,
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

  async remove(id: string) {
    try {
      const usuario = await this.usuarioRepository.findOne({
        where: { id },
      });

      if (!usuario) {
        throw new Error(`usuario no encontrado`);
      }

      const rolUsuario = await this.rolUsuarioRepository.findOne({
        where: { usuario: { id } },
      });

      if (rolUsuario) {
        await this.rolUsuarioRepository.remove(rolUsuario);
      }

      await this.usuarioRepository.remove(usuario);

      return {
        message: `cliente con ID ${id} eliminado exitosamente`,
      };
    } catch (error) {
      handleError(error, this.logger);
    }
  }
}
