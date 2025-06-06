import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientesController } from './clientes.controller';
import { ClientesService } from './clientes.service';
import { Cliente } from './entities/cliente.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import { Role } from 'src/roles/entities/role.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { ClienteSegurosService } from 'src/cliente-seguros/cliente-seguros.service';

@Module({
  controllers: [ClientesController],
  providers: [ClientesService, ClienteSegurosService],
  imports: [TypeOrmModule.forFeature([Cliente, Usuario, Role, Seguro, ClienteSeguro])],
})
export class ClientesModule {}
