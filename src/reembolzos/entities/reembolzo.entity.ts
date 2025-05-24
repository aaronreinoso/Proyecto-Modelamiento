import { ArchivoReembolzo } from "src/archivo-reembolzos/entities/archivo-reembolzo.entity";
import { Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Reembolzo {

    @PrimaryGeneratedColumn('uuid') // Define correctamente la PK
    id: string;

    @OneToMany(() => ArchivoReembolzo, archivo => archivo.reembolzo)
    archivosReembolzo: ArchivoReembolzo[];

}
