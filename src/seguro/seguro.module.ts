import { Module } from '@nestjs/common';
import { SeguroService } from './seguro.service';
import { SeguroController } from './seguro.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seguro } from './entities/seguro.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { Beneficio } from 'src/beneficios/entities/beneficio.entity';
import { Cobertura } from 'src/cobertura/entities/cobertura.entity';
import { TipoSeguro } from 'src/tipo-seguro/entities/tipo-seguro.entity';

@Module({
  controllers: [SeguroController],
  providers: [SeguroService],
  imports: [
    TypeOrmModule.forFeature([
      Seguro,
      Beneficio,
      Cobertura,
      TipoSeguro,
      ClienteSeguro,
    ]),
  ],
})
export class SeguroModule {}
