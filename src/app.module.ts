import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsuariosModule } from './usuarios/usuarios.module';
import { RolesModule } from './roles/roles.module';
import { BeneficiosModule } from './beneficios/beneficios.module';
import { CoberturaModule } from './cobertura/cobertura.module';
import { ClientesModule } from './clientes/clientes.module';
import { SeguroModule } from './seguro/seguro.module';
import { ReembolzosModule } from './reembolzos/reembolzos.module';
import { ArchivoReembolzosModule } from './archivo-reembolzos/archivo-reembolzos.module';
import { TipoSeguroModule } from './tipo-seguro/tipo-seguro.module';
import { ArchivosSeguroModule } from './archivos-seguro/archivos-seguro.module';
import { ClienteSegurosModule } from './cliente-seguros/cliente-seguros.module';
import { PagoModule } from './pago/pago.module';
import { ReportesModule } from './reportes/reportes.module';

@Module({
  imports: [
    ConfigModule.forRoot(),

    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      database: process.env.DB_NAME,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      autoLoadEntities: true,
      synchronize: true,
    }),

    UsuariosModule,

    RolesModule,

    BeneficiosModule,

    CoberturaModule,

    ClientesModule,

    ClienteSegurosModule,

    SeguroModule,

    ReembolzosModule,

    ArchivoReembolzosModule,

    TipoSeguroModule,

    ArchivosSeguroModule,

    PagoModule,

    ReportesModule,
  ],
})
export class AppModule {}
