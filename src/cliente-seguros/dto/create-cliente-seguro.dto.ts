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

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  preexistenciaMedica: string[]; // Array con preexistencias médicas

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

  @IsString()
  @IsOptional()
  firma?: string; // Firma del cliente, opcional

  @IsBoolean()
  @IsOptional()
  option?: boolean; // Opción del cliente, opcional
}
