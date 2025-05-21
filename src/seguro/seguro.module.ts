import { Module } from '@nestjs/common';
import { SeguroService } from './seguro.service';
import { SeguroController } from './seguro.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seguro } from './entities/seguro.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';

@Module({
  controllers: [SeguroController],
  providers: [SeguroService],
  imports: [TypeOrmModule.forFeature([Seguro, ClienteSeguro])],
})
export class SeguroModule {}
