import { RolUsuario } from "src/rol-usuarios/entities/rol-usuario.entity";
import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from "typeorm";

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
        default: true,})
    isActive: boolean;

    @OneToMany(() => RolUsuario, rolUsuario => rolUsuario.usuario)
    @JoinColumn({ name: 'idRolUsuario' })
    rolesUsuario: RolUsuario[];
}
