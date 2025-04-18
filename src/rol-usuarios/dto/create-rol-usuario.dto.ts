import { IsUUID } from "class-validator";

export class CreateRolUsuarioDto {
    @IsUUID()
    idRol: string;

    @IsUUID()
    idUsuario: string;
}
