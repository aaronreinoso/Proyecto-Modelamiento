import { IsDate, IsDateString, IsString } from "class-validator";

export class CreateHistorialPagoDto {
    @IsString()
    idCliente: string;
    @IsString()
    idClienteSeguro: string;
    @IsDateString()
    fecha: string;

}
