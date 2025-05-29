import { Module } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';
import { UsuariosController } from './usuarios.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuario } from './entities/usuario.entity';
import { RolUsuariosModule } from 'src/rol-usuarios/rol-usuarios.module';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { Role } from 'src/roles/entities/role.entity';
import { RolUsuario } from 'src/rol-usuarios/entities/rol-usuario.entity';

@Module({
  controllers: [UsuariosController],
  providers: [UsuariosService],
  //importar El modulo RolUsuariosModule para poder usar el servicio RolUsuariosService
  imports: [TypeOrmModule.forFeature([Usuario, Cliente, Role, RolUsuario]), RolUsuariosModule],
})
export class UsuariosModule {}
