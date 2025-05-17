import { ClienteSeguro } from "src/cliente-seguros/entities/cliente-seguro.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
@Entity()
export class Seguro {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text')
    tipo: string;

    @Column('text')
    nombre: string;
    
    @Column('text')
    tipoPago: string;

    @Column('text')
    cobertura: string;

    @Column('text')
    beneficios: string

    @Column('float')
    valoraPagar: number;
    
    // Relaciones con otras tablas
    @OneToMany(() => ClienteSeguro, clienteSeguro => clienteSeguro.seguro)
    clientesSeguro: ClienteSeguro[];
}
