import { Cliente } from 'src/clientes/entities/cliente.entity';
import { Role } from 'src/roles/entities/role.entity';
import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Usuario {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text', {
    unique: true,
  })
  correo: string;

  @Column('text')
  contrasenia: string;

  @Column('boolean', {
    default: true,
  })
  isActive: boolean;

  @OneToOne(() => Cliente, (cliente) => cliente.usuario, { nullable: true })
  @JoinColumn()
  cliente: Cliente | null;

  @ManyToMany(() => Role, (rol) => rol.usuarios)
  @JoinTable()
  roles: Role[];
}
