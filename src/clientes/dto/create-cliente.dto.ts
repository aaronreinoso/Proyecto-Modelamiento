import { IsDateString, IsEmail, IsIn, IsNotEmpty, IsOptional, IsString, Length, Max, Min } from 'class-validator';

export class CreateClienteDto {
    @IsString()
    @IsNotEmpty()
    @Length(10, 10)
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

    @IsEmail()
    @IsOptional()
    correo?: string;

    @IsString()
    @IsNotEmpty()
    @IsOptional()
    contrasenia: string;
    
}