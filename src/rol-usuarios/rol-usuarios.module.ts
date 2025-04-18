import { Module } from '@nestjs/common';
import { RolUsuariosService } from './rol-usuarios.service';
import { RolUsuariosController } from './rol-usuarios.controller';

@Module({
  controllers: [RolUsuariosController],
  providers: [RolUsuariosService],
})
export class RolUsuariosModule {}
