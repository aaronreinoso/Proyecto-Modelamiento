import { Injectable, InternalServerErrorException, Logger, UnauthorizedException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { Repository } from 'typeorm';
import { handleError } from 'src/utils/handleError';
import { LoginUsuarioDto } from './dto/login-usuario.dto';

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger('UsuariosService');

  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async crearUsuario(createUsuarioDto: CreateUsuarioDto) {
    try  {
        const usuario = this.usuarioRepository.create(createUsuarioDto);
        return await this.usuarioRepository.save(usuario);
    }  catch (error) {
      handleError(error, this.logger); //capturar el error
    }
  }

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

  obtenerUsuarios() {
    return this.usuarioRepository.find({
      relations: ['rolesUsuario', 'rolesUsuario.role'],
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} usuario`;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return `This action updates a #${id} usuario`;
  }

  remove(id: number) {
    return `This action removes a #${id} usuario`;
  }
}
