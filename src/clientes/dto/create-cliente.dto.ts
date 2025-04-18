import { IsDateString, IsNotEmpty, IsString, IsIn, IsEmail } from 'class-validator';

export class CreateClienteDto {
    @IsString()
    @IsNotEmpty()
    cedula: string;

    @IsString()
    @IsNotEmpty()
    nombreCompleto: string;

    @IsString()
    @IsNotEmpty()
    celular: string;

    @IsDateString()  // Formato: YYYY-MM-DD
    @IsNotEmpty()
    fechaNacimiento: Date;

    @IsString()
    @IsNotEmpty()
    direccion: string;

    @IsString()
    @IsIn(['Masculino', 'Femenino', 'Otro'])
    genero: string;

    @IsString()
    @IsIn(['Soltero', 'Casado', 'Divorciado', 'Viudo'])
    estadoCivil: string;
}