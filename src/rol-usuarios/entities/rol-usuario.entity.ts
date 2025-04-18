import { Role } from "src/roles/entities/role.entity";
import { Usuario } from "src/usuarios/entities/usuario.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class RolUsuario {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @ManyToOne(() => Usuario, usuario => usuario.rolesUsuario) 
    @JoinColumn({ name: 'idUsuario' })
    usuario: Usuario;

    // @ManyToOne(() => Role, role => role.usuariosRole)
    // @JoinColumn({ name: 'idRol' })
    // role: Role;
}
