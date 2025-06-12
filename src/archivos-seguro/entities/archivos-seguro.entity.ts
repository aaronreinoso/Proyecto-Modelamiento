import { ClienteSeguro } from "src/cliente-seguros/entities/cliente-seguro.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ArchivosSeguro {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text',{
        unique: true
    })
    url: string

    @Column('text', { nullable: true, default: 'null' })
    nombreArchivo: string;
    
    @Column('text')
    idClienteSeguro: string

    //conexion con ClienteSeguro
    @ManyToOne(()=> ClienteSeguro, clienteSeguro => clienteSeguro.archivosSeguros)
    @JoinColumn({ name: 'idArchivoSeguro' }) // Nombre de la columna en la tabla ArchivosSeguro
    clienteSeguro: ClienteSeguro;
}
