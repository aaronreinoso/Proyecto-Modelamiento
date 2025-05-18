import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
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
    try {
      const usuario = this.usuarioRepository.create(createUsuarioDto);
      return await this.usuarioRepository.save(usuario);
    } catch (error) {
      handleError(error, this.logger); //capturar el error
    }
  }

  async login(loginDto: LoginUsuarioDto) {
    const { correo, contrasenia } = loginDto;

    try {
      const user = await this.usuarioRepository.findOne({
        where: { correo },
        relations: ['rolesUsuario'], // si necesitas cargar relaciones
      });
      if (!user || user.contrasenia !== contrasenia) {
        throw new UnauthorizedException('Correo o contraseña inválidos');
      }
      const { contrasenia: _, ...userSinContrasenia } = user;
      return userSinContrasenia;
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  obtenerUsuarios() {
    return `This action returns all usuarios`;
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
