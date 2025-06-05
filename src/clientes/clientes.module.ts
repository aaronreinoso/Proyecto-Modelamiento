import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientesController } from './clientes.controller';
import { ClientesService } from './clientes.service';
import { Cliente } from './entities/cliente.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Role } from 'src/roles/entities/role.entity';

@Module({
  controllers: [ClientesController],
  providers: [ClientesService],
  imports: [TypeOrmModule.forFeature([Cliente, Usuario, Role])],
})
export class ClientesModule {}
