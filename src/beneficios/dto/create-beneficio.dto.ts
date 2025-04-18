import { IsString } from "class-validator";

export class CreateBeneficioDto {
    @IsString()
    nombreBeneficio: string;

}
