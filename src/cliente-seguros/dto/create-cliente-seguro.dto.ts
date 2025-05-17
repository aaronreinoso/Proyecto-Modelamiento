import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsDate, IsObject, IsString, IsUUID } from "class-validator";

export class CreateClienteSeguroDto {
@IsUUID()
    idCliente: string;

    @IsUUID()
    idSeguro: string;

    @IsArray()
    @IsString({ each: true })
    beneficiarios: string[]; // Array de nombres de beneficiarios

    @IsObject()
    preexistenciaMedica: Record<string, boolean>; // Objeto con preexistencias médicas

    @IsBoolean()
    pago: boolean;

    @IsDate()
    @Type(() => Date)
    fechaFinContrato: Date;

    @IsDate()
    @Type(() => Date)
    fechaInicioContrato: Date;

    @IsDate()
    @Type(() => Date)
    fechaProximoPago: Date;

}
