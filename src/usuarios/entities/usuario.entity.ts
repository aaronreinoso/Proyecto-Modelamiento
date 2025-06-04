import { Role } from 'src/roles/entities/role.entity';
import {
  Column,
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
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

  @Column('uuid', {
    nullable: true,
  })
  idCliente: string;

  @Column('boolean', {
    default: true,
  })
  isActive: boolean;

  @ManyToMany(() => Role, (rol) => rol.usuarios)
  @JoinTable()
  roles: Role[];
}
