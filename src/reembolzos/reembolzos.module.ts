import { Module } from '@nestjs/common';
import { ReembolzosService } from './reembolzos.service';
import { ReembolzosController } from './reembolzos.controller';
import { Type } from 'class-transformer';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reembolzo } from './entities/reembolzo.entity';
import { ArchivoReembolzo } from 'src/archivo-reembolzos/entities/archivo-reembolzo.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';

@Module({
  controllers: [ReembolzosController],
  providers: [ReembolzosService],
  imports: [TypeOrmModule.forFeature([Reembolzo, ArchivoReembolzo, ClienteSeguro])],
})
export class ReembolzosModule {}
