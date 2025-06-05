import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { Usuario } from 'src/usuarios/entities/usuario.entity';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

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

  @OneToOne(() => Usuario, (usuario) => usuario.cliente, {
    eager: true,
    nullable: true,
    cascade: true,
  })
  usuario: Usuario;

  // Relaciones con otras tablas
  @OneToMany(() => ClienteSeguro, (clienteSeguro) => clienteSeguro.cliente)
  segurosCliente: ClienteSeguro[];
}
