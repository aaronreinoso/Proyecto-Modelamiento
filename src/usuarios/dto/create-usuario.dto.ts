import { IsEmail, IsOptional, IsString, IsUUID } from "class-validator";

export class CreateUsuarioDto {
    @IsEmail()
    correo: string;

    @IsString()
    contrasenia: string;
    

    @IsUUID()
    @IsOptional()
    idCliente?: string;

    //este campo es para asignar el rol al usuario
    @IsUUID()
    idRol: string;

}
