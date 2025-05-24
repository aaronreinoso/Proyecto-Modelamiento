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
        contrasenia: undefined, // No devolver la contraseña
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
