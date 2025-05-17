import { IsString } from "class-validator";

export class CreateReembolzoDto {

    @IsString()
    idClienteSeguro: string;
    
}
