import { Cliente } from "src/clientes/entities/cliente.entity";
import { Seguro } from "src/seguro/entities/seguro.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class ClienteSeguro {
    @PrimaryGeneratedColumn('uuid')
    id: string;
    

    @Column('json')
    beneficiarios: Record<string, any>; // Cambiado a 'json' para almacenar un array de objetos

    @Column('json')
    preexistenciaMedica: Record<string, any>; // Cambiado a 'json' para almacenar un array de objetos

    @Column('boolean')
    pago: boolean;   
    
    @Column('date')
    fechaFinContrato: Date;

    @Column('date')
    fechaInicioContrato: Date;
    
    @Column('date')
    fechaProximoPago: Date;
    

//conexiones entre tablas 
    @ManyToOne(() => Cliente, cliente => cliente.segurosCliente)
    @JoinColumn({ name: 'idCliente' })
    cliente: Cliente;

    @ManyToOne(() => Seguro, seguro => seguro.clientesSeguro)
    @JoinColumn({ name: 'idSeguro' })
    seguro: Seguro;
}
