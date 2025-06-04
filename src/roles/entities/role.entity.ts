import { Usuario } from 'src/usuarios/entities/usuario.entity';
import {
    Column,
    Entity,
    ManyToMany,
    PrimaryGeneratedColumn
} from 'typeorm';

@Entity()
export class Role {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text', {
    unique: true,
  })
  nombreRol: string;

  @ManyToMany(() => Usuario, (usuario) => usuario.roles)
  usuarios: Usuario[];
}
