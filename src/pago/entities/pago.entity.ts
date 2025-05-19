import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity()
export class Pago {
     @PrimaryGeneratedColumn('uuid')
        id: string;
    
        @Column('text')
        idClienteSeguro: string;
    
        @Column('text')
        idCliente: string;
    
        @Column('date')
        fecha: Date;
}
