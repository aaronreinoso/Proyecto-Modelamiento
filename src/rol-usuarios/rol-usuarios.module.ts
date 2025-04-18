import { Module } from '@nestjs/common';
import { RolUsuariosService } from './rol-usuarios.service';
import { RolUsuariosController } from './rol-usuarios.controller';
import { Type } from 'class-transformer';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolUsuario } from './entities/rol-usuario.entity';
import { Role } from 'src/roles/entities/role.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';

@Module({
  controllers: [RolUsuariosController],
  providers: [RolUsuariosService],
  imports: [TypeOrmModule.forFeature([RolUsuario, Role, Usuario])],
})
export class RolUsuariosModule {}
