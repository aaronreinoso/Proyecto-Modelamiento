import {IsDateString, IsString } from "class-validator";
export class CreatePagoDto {
     @IsString()
        idCliente: string;
        @IsString()
        idClienteSeguro: string;
        @IsDateString()
        fecha: string;
}
