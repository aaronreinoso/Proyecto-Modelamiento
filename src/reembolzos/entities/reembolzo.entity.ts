import { ArchivoReembolzo } from "src/archivo-reembolzos/entities/archivo-reembolzo.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Reembolzo {

    @PrimaryGeneratedColumn('uuid') // Define correctamente la PK
    id: string;

    @Column()
    idClienteSeguro: string;

    @Column()
    idSeguro: string;

    @Column()
    motivo: string;

    @Column('float')
    monto: number;

    @Column({ nullable: true })
    descripcion: string;

    @OneToMany(() => ArchivoReembolzo, archivo => archivo.reembolso)
    archivosReembolzo: ArchivoReembolzo[];

}
