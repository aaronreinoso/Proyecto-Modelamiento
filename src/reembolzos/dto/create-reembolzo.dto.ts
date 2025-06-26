import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateReembolzoDto {

  @IsUUID()
  idClienteSeguro: string;

  @IsUUID()
  idSeguro: string;

  @IsString()
  @IsNotEmpty()
  motivo: string;

  @Type(()=>Number)
  @IsNumber()
  monto: number;

  @IsString()
  descripcion: string;

  @IsString()
  @IsOptional()
  estado: string

}
