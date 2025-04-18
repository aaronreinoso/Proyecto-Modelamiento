import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Cliente {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text', {
        unique: true,
    })
    cedula: string;

    @Column('text')
    nombreCompleto: string;

    @Column('text')
    celular: string;

    @Column('date')  
    fechaNacimiento: Date;

    @Column('text')
    direccion: string;

    @Column('text')
    genero: string;

    @Column('text')
    estadoCivil: string;

}
