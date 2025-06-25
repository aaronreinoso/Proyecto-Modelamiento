import { Reembolzo } from 'src/reembolzos/entities/reembolzo.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class ArchivoReembolzo {

    @PrimaryGeneratedColumn('uuid')
    id: string; // <-- Columna primaria propia

    @Column('text', {
        unique: true,
    })
    url: string;

    // Conexión ManyToOne con Reembolzo
    @ManyToOne(() => Reembolzo, reembolzo => reembolzo.archivosReembolzo)
    @JoinColumn({ name: 'idReembolzo' }) // Nombre de la columna en la tabla ArchivoReembolzo
    reembolso: Reembolzo;

}
