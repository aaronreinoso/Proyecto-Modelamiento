import { RolUsuario } from "src/rol-usuarios/entities/rol-usuario.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Role {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text', {
        unique: true,
    })
    nombreRol: string;

    // @OneToMany(() => RolUsuario, rolUsuario => rolUsuario.role)
    // usuariosRole: RolUsuario[];
}
