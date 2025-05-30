import { Injectable, InternalServerErrorException, Logger, UnauthorizedException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handleError';
import { RolUsuariosService } from 'src/rol-usuarios/rol-usuarios.service';
import { LoginUsuarioDto } from './dto/login-usuario.dto';

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger('UsuariosService');

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly rolUsuarioService: RolUsuariosService,
  )  { }

  async login(loginDto: LoginUsuarioDto): Promise<{
    id: string;
    roles: { id: string; nombreRol: string }[];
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
      const roles = user.rolesUsuario.map(ru => ({
        id: ru.role.id,
        nombreRol: ru.role.nombreRol,
      }));

      // Devolvemos únicamente id de usuario y el arreglo roles
      return {
        id: user.id,
        roles,
      };

    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      this.logger.error('Error en login de usuario', error.stack);
      throw new InternalServerErrorException('Error inesperado, revisar logs en el servidor');
    }
  }

  async crearUsuario(createUsuarioDto: CreateUsuarioDto) {
    try  {
      
        const usuario = this.usuarioRepository.create(createUsuarioDto);
        await this.usuarioRepository.save(usuario);


      const rolUsuarioDto = {
        idUsuario: usuario.id,
        idRol: createUsuarioDto.idRol,
      };
      this.rolUsuarioService.asignarRolAUsuario(rolUsuarioDto);
      return {
        ...usuario,
        contrasenia: "******", // No devolver la contraseña
        idRol: createUsuarioDto.idRol,
      }

    }  catch (error) {
      handleError(error, this.logger); //capturar el error
    }
  }

  async obtenerUsuarios() {
    try {
      const usuarios= await this.usuarioRepository.find({
        relations: ['rolesUsuario', 'rolesUsuario.role'],
      });

      return usuarios.map((usuario) => ({
      correo: usuario.correo,
      contrasenia: "******",
      rol: usuario.rolesUsuario[0]?.role.nombreRol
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
      
      const usuario = await this.usuarioRepository.findOne({ where: { id }, });
      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }
      if (updateUsuarioDto.contrasenia) {
        usuario.contrasenia = updateUsuarioDto.contrasenia;
      }
      if (updateUsuarioDto.correo) {
        usuario.correo = updateUsuarioDto.correo;
      }
      await this.usuarioRepository.save(usuario);


      if (updateUsuarioDto.idRol) {
        await this.rolUsuarioService.actualizarRolUsuario(usuario.id, {
          idRol: updateUsuarioDto.idRol,
        });
      }

      return {
        ...usuario,
        contrasenia: undefined, // No devolver la contraseña
        idRol: updateUsuarioDto.idRol,
      }

    } catch (error) {
      handleError(error, this.logger);
    }
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
