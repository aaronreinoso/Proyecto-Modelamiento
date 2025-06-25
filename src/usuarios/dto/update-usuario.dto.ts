import { PartialType } from '@nestjs/mapped-types';
import { CreateUsuarioDto } from './create-usuario.dto';
import { IsEmail, IsOptional, IsString, IsUUID } from 'class-validator';

export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {
  @IsEmail(
    {},
    {
      message:
        'El correo proporcionado no es válido. Por favor ingresa un correo electrónico correcto.',
    },
  )
  correo: string;

 // Para cambio de contraseña (no encriptado)
  @IsString()
  @IsOptional()
  contraseniaActual?: string;

  @IsString()
  @IsOptional()
  contraseniaNueva?: string;

  //este campo es para asignar el rol al usuario
  @IsUUID()
  @IsOptional()
  idRol: string;

  @IsString()
  @IsOptional()
  idCliente?: string | null;
}
