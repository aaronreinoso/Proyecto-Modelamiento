import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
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
}
