import { Module } from '@nestjs/common';
import { CoberturaService } from './cobertura.service';
import { CoberturaController } from './cobertura.controller';

@Module({
  controllers: [CoberturaController],
  providers: [CoberturaService],
})
export class CoberturaModule {}
