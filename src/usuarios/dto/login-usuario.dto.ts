import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginUsuarioDto {
  @IsEmail(
    {}, 
    { message: 'El correo proporcionado no es válido. Por favor ingresa un correo electrónico correcto.' }
  )
  correo: string;

  @IsNotEmpty(
    { message: 'La contraseña es obligatoria. No puede estar vacía.' }
  )
  contrasenia: string;
}
