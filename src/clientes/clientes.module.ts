import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientesController } from './clientes.controller';
import { ClientesService } from './clientes.service';
import { Cliente } from './entities/cliente.entity';

@Module({
  controllers: [ClientesController],
  providers: [ClientesService],
  imports: [TypeOrmModule.forFeature([Cliente])],
})
export class ClientesModule {}
