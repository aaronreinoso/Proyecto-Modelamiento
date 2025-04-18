import { Module } from '@nestjs/common';
import { CoberturaService } from './cobertura.service';
import { CoberturaController } from './cobertura.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Cobertura } from './entities/cobertura.entity';

@Module({
  controllers: [CoberturaController],
  providers: [CoberturaService],
  imports: [TypeOrmModule.forFeature([Cobertura])] // Add your entity here, e.g., [Cobertura]
})
export class CoberturaModule {}
