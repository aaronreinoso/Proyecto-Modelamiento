import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity()
export class HistorialPago {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text', { unique: true })
    idClienteSeguro: string;

    @Column('text', { unique: true })
    idCliente: string;

    @Column('date')
    fecha: Date;
}
