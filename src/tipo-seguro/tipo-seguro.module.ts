import { Module } from '@nestjs/common';
import { TipoSeguroService } from './tipo-seguro.service';
import { TipoSeguroController } from './tipo-seguro.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TipoSeguro } from './entities/tipo-seguro.entity';
import { Beneficio } from 'src/beneficios/entities/beneficio.entity';
import { Cobertura } from 'src/cobertura/entities/cobertura.entity';

@Module({
  controllers: [TipoSeguroController],
  providers: [TipoSeguroService],
  imports: [TypeOrmModule.forFeature([TipoSeguro, Beneficio, Cobertura])],
})
export class TipoSeguroModule {}
