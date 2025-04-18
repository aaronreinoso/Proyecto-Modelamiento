import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { RolUsuariosService } from './rol-usuarios.service';
import { CreateRolUsuarioDto } from './dto/create-rol-usuario.dto';
import { UpdateRolUsuarioDto } from './dto/update-rol-usuario.dto';

@Controller('rol-usuarios')
export class RolUsuariosController {
  constructor(private readonly rolUsuariosService: RolUsuariosService) {}

  @Post()
  create(@Body() createRolUsuarioDto: CreateRolUsuarioDto) {
    return this.rolUsuariosService.create(createRolUsuarioDto);
  }

  @Get()
  findAll() {
    return this.rolUsuariosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolUsuariosService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRolUsuarioDto: UpdateRolUsuarioDto) {
    return this.rolUsuariosService.update(+id, updateRolUsuarioDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rolUsuariosService.remove(+id);
  }
}
