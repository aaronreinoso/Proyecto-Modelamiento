import { ArchivoReembolzo } from "src/archivo-reembolzos/entities/archivo-reembolzo.entity";
import { ClienteSeguro } from "src/cliente-seguros/entities/cliente-seguro.entity";
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Reembolzo {

    @PrimaryGeneratedColumn('uuid') // Define correctamente la PK
    id: string;

    @Column()
    idSeguro: string;

    @Column()
    motivo: string;

    @Column('float')
    monto: number;

    @Column()
    descripcion: string;

    @Column({nullable: true})
    estado?: string;

    @OneToMany(() => ArchivoReembolzo, archivo => archivo.reembolso)
    archivosReembolzo: ArchivoReembolzo[];

    @ManyToOne(() => ClienteSeguro, cliente => cliente.reembolsos)
    @JoinColumn()
    idClienteSeguro: ClienteSeguro;
}
