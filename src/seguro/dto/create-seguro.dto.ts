import {
  ArrayNotEmpty,
  IsArray,
  IsNumber,
  IsOptional,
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

  @IsNumber()
  @IsOptional()
  valorCobertura?: number; 

  @IsString()
  @IsOptional()
  duracion?: string;

}
