import {IsNumber, IsString } from "class-validator";

export class CreateSeguroDto {
    @IsString()
    tipo: string;
   
    @IsString()
    nombre: string;
       
    @IsString()
    tipoPago: string;
   
    @IsString()
    cobertura: string;
   
    @IsString()
    beneficios: string
   
    @IsNumber()
    valoraPagar: number;
}
