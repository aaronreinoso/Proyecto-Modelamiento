import { IsString } from "class-validator";

export class CreateTipoSeguroDto {
     @IsString()
     nombreTipoSeguro: string;
}
