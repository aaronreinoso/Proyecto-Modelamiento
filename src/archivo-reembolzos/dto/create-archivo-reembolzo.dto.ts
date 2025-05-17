import { IsString } from "class-validator";
import { Reembolzo } from "src/reembolzos/entities/reembolzo.entity";
import { JoinColumn, ManyToOne } from "typeorm";

export class CreateArchivoReembolzoDto {

    @IsString()
    idReembolzo: string;

    @IsString()
    url: string;

}
