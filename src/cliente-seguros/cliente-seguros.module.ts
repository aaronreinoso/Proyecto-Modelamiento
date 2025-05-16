import { Module } from '@nestjs/common';
import { ClienteSegurosService } from './cliente-seguros.service';
import { ClienteSegurosController } from './cliente-seguros.controller';

@Module({
  controllers: [ClienteSegurosController],
  providers: [ClienteSegurosService],
})
export class ClienteSegurosModule {}
