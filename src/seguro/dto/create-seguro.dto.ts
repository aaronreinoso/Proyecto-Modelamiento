import {
  ArrayNotEmpty,
  IsArray,
  IsNumber,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateSeguroDto {
  @IsString()
  nombre: string;

  @IsString()
  tipoPago: string;

  @IsNumber()
  valoraPagar: number;

  @IsUUID()
  tipoSeguro: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsUUID('all', { each: true })
  coberturas: string[];

  @IsArray()
  @ArrayNotEmpty()
  @IsUUID('all', { each: true })
  beneficios: string[];
}
