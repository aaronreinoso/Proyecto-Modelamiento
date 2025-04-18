import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Post()
  crearRol(@Body() createRoleDto: CreateRoleDto) {
    return this.rolesService.crearRol(createRoleDto);
  }

  @Get()
  obtenerRoles() {
    return this.rolesService.obtenerRoles();
  }

  @Get(':id')
  obtenerRolPorId(@Param('id') id: string) {
    return this.rolesService.obtenerRolPorId(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRoleDto: UpdateRoleDto) {
    return this.rolesService.update(+id, updateRoleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rolesService.remove(+id);
  }
}
