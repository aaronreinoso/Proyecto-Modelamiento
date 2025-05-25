import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RolUsuariosService } from './rol-usuarios.service';
import { CreateRolUsuarioDto } from './dto/create-rol-usuario.dto';
import { UpdateRolUsuarioDto } from './dto/update-rol-usuario.dto';
import { RolUsuario } from './entities/rol-usuario.entity';

@Controller('rol-usuarios')
export class RolUsuariosController {
  constructor(private readonly rolUsuariosService: RolUsuariosService) {}

  @Post('asignar')
  async asignarRolAUsuario(
    @Body() createRolUsuarioDto: CreateRolUsuarioDto,
  ): Promise<RolUsuario> {
    const rolUsuario =
      await this.rolUsuariosService.asignarRolAUsuario(createRolUsuarioDto);
    if (!rolUsuario) {
      throw new Error('Failed to assign role to user');
    }
    return rolUsuario;
  }

  @Get()
  findAll() {
    return this.rolUsuariosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolUsuariosService.obtenerRolesDeUsuario(id);
  }

  @Patch(':id')
  actualizarRolUsuario(
    @Param('id') id: string,
    @Body() updateRolUsuarioDto: UpdateRolUsuarioDto,
  ) {
    return this.rolUsuariosService.actualizarRolUsuario(id, updateRolUsuarioDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rolUsuariosService.remove(+id);
  }
}
