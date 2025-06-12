import { IsString, IsUUID } from 'class-validator';

export class CreateArchivosSeguroDto {
  @IsString()
  url: string;

  @IsString()
  nombreArchivo?: string;

  @IsUUID()
  clienteSeguroId: string;
}
