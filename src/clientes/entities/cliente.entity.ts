import { ClienteSeguro } from "src/cliente-seguros/entities/cliente-seguro.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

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

    @Column('text',{unique: true, nullable: true})
    correo: string;

    @Column('text', {nullable: true})
    contrasenia: string;

    
    // Relaciones con otras tablas
    @OneToMany(() => ClienteSeguro, clienteSeguro => clienteSeguro.cliente)
    segurosCliente: ClienteSeguro[];
}
