import { IsString } from "class-validator";

export class CreateCoberturaDto {
    @IsString()
    nombreCobertura: string;
}
