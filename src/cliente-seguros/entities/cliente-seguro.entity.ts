import { ArchivosSeguro } from 'src/archivos-seguro/entities/archivos-seguro.entity';
import { Cliente } from 'src/clientes/entities/cliente.entity';
import { Reembolzo } from 'src/reembolzos/entities/reembolzo.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class ClienteSeguro {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('json', { nullable: true })
  beneficiarios: Record<string, any>; // Cambiado a 'json' para almacenar un array de objetos

  @Column('json', { nullable: true })
  preexistenciaMedica: Record<string, any>; // Cambiado a 'json' para almacenar un array de objetos

  @Column('boolean')
  pago: boolean;

  @Column('date', { nullable: true })
  fechaFinContrato: Date;

  @Column('date', {})
  fechaInicioContrato: Date;

  @Column('date', { nullable: true })
  fechaProximoPago: Date;

  @Column('text', { nullable: true, default: 'null' })
  firma: string;

  //nueva columna para el estado de la subida de archivos, debe estar por defecto en 'pendiente', y debe estar por defecto en false
  @Column('boolean', { default: false })
  archivosAprobados: boolean;

  //conexiones entre tablas
  @ManyToOne(() => Cliente, (cliente) => cliente.segurosCliente)
  @JoinColumn({ name: 'idCliente' })
  cliente: Cliente;

  @ManyToOne(() => Seguro, (seguro) => seguro.clientesSeguro)
  @JoinColumn({ name: 'idSeguro' })
  seguro: Seguro;

  @OneToMany(
    () => ArchivosSeguro,
    (archivosSeguro) => archivosSeguro.clienteSeguro,
  )
  archivosSeguros: ArchivosSeguro[];

  //relacion con reembolso
  @OneToMany( () => Reembolzo,
    (reembolso) => reembolso.idClienteSeguro,
  )
  reembolsos: Reembolzo[];
}
