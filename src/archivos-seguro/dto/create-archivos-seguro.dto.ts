import { IsString, IsUUID } from "class-validator";

export class CreateArchivosSeguroDto {
    @IsString()
    url: string;

   
}
