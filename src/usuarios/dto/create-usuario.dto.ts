import { IsOptional, IsString } from "class-validator";

export class CreateUsuarioDto {
    @IsString()
    correo: string;

    @IsString()
    contrasenia: string;

    @IsString()
    @IsOptional()
    idCliente?: string;
}
