import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDate,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateClienteSeguroDto {
  @IsUUID()
  idCliente: string;

  @IsUUID()
  idSeguro: string;

  @IsArray()
  @IsString({ each: true })
  beneficiarios: string[]; // Array de nombres de beneficiarios

  @IsObject()
  @IsOptional()
  preexistenciaMedica: Record<string, boolean>; // Objeto con preexistencias médicas

  @IsBoolean()
  @IsOptional()
  pago: boolean;

  @IsDate()
  @Type(() => Date)
  @IsOptional()
  fechaFinContrato: Date;

  @IsDate()
  @Type(() => Date)
  @IsOptional()
  fechaInicioContrato: Date;

  @IsDate()
  @Type(() => Date)
  @IsOptional()
  fechaProximoPago: Date;
}
