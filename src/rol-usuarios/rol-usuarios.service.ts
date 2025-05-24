import { Injectable, Logger } from '@nestjs/common';
import { CreateRolUsuarioDto } from './dto/create-rol-usuario.dto';
import { UpdateRolUsuarioDto } from './dto/update-rol-usuario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { RolUsuario } from './entities/rol-usuario.entity';
import { Repository } from 'typeorm';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Role } from 'src/roles/entities/role.entity';
import { handleError } from 'src/utils/handleError';

@Injectable()
export class RolUsuariosService {
  private readonly logger = new Logger(RolUsuariosService.name);
  constructor(
    @InjectRepository(RolUsuario)
    private readonly rolUsuarioRepository: Repository<RolUsuario>,
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async asignarRolAUsuario(createRolUsuarioDto: CreateRolUsuarioDto) {
    try {
      const { idUsuario, idRol } = createRolUsuarioDto;
      const usuario = await this.usuarioRepository.findOne({
        where: { id: idUsuario },
      });
      if (!usuario) {
        throw new Error('Usuario no encontrado');
      }

      const role = await this.roleRepository.findOne({ where: { id: idRol } });
      if (!role) {
        throw new Error('Rol no encontrado');
      }

      const rolUsuario = this.rolUsuarioRepository.create({
        usuario,
        role,
      });

      return this.rolUsuarioRepository.save(rolUsuario);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  findAll() {
    return `This action returns all rolUsuarios`;
  }

  async obtenerRolesDeUsuario(idUsuario: string): Promise<RolUsuario[]> {
    return this.rolUsuarioRepository.find({
      where: { usuario: { id: idUsuario } },
      relations: ['role'],
    });
  }

  //paso idUsuario y el rol que quiero asignar
  async actualizarRolUsuario(idUsuario: string, updateRolUsuarioDto: UpdateRolUsuarioDto) {
    try{
      //busco el rolUsuario por el idUsuario
    const rolUsuario = await this.rolUsuarioRepository.findOne({where: { usuario: { id: idUsuario } },
      relations: ['usuario', 'role'],
    });
    if (!rolUsuario) {
      throw new Error('Rol de usuario no encontrado');
    }
     // cambio el rol de usuario
   
      const role = await this.roleRepository.findOne({
        where: { id: updateRolUsuarioDto.idRol },
      });
      if (!role) {
        throw new Error('Rol no encontrado');
      }
      rolUsuario.role = role;
    

    return await this.rolUsuarioRepository.save(rolUsuario); 
    }catch (error) {
      handleError(error, this.logger);
    }
  }

  remove(id: number) {
    return `This action removes a #${id} rolUsuario`;
  }
}
