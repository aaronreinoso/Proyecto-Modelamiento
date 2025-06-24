import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PagoService } from './pago.service';
import { PagoController } from './pago.controller';
import { Pago } from './entities/pago.entity';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Pago, Cliente, ClienteSeguro])],
  controllers: [PagoController],
  providers: [PagoService],
})
export class PagoModule {}
