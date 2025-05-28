import { Injectable } from '@nestjs/common';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './entities/role.entity';
import { Repository, Not } from 'typeorm';
import { handleError } from 'src/utils/handleError';
import { Logger } from '@nestjs/common';

@Injectable()
export class RolesService {
  private readonly logger = new Logger(RolesService.name);

  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) {}

  async crearRol(createRoleDto: CreateRoleDto) {
    try {
      const roleExistente = await this.roleRepository.findOne({
        where: { nombreRol: createRoleDto.nombreRol },
      });

      if (roleExistente) {
        throw new Error('Ya existe un rol con ese nombre');
      }

      const role = this.roleRepository.create(createRoleDto);
      return await this.roleRepository.save(role);
    } catch (error) {
      handleError(error, this.logger);
    }
  }

  async obtenerRoles() {
    try {
      // Import Not from typeorm at the top: import { Not } from 'typeorm';
      return await this.roleRepository.find({
        relations: ['usuariosRole'],
        where: { nombreRol: Not('Cliente') },
      });
    } catch (error) {
      handleError(error, this.logger);
    }
  }
  obtenerRolPorId(id: number) {
    return `This action returns a #${id} role`;
  }

  update(id: number, updateRoleDto: UpdateRoleDto) {
    return `This action updates a #${id} role`;
  }

  remove(id: number) {
    return `This action removes a #${id} role`;
  }
}
