import {
  ArrayNotEmpty,
  IsArray,
  IsBoolean,
  IsEmail,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';

export class CreateUsuarioDto {
  @IsEmail()
  correo: string;

  @IsString()
  contrasenia: string;

  @IsBoolean()
  @IsOptional()
  isActive: boolean;

  @IsUUID()
  idRol: string;

  @IsUUID()
  @IsOptional()
  idCliente?: string | null;
}
