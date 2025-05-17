import { Module } from '@nestjs/common';
import { ClienteSegurosService } from './cliente-seguros.service';
import { ClienteSegurosController } from './cliente-seguros.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClienteSeguro } from './entities/cliente-seguro.entity';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ClienteSeguro, Cliente, Seguro]),],
  controllers: [ClienteSegurosController],
  providers: [ClienteSegurosService],
})
export class ClienteSegurosModule {}
