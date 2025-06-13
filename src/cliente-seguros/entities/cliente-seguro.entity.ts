import { ArchivosSeguro } from 'src/archivos-seguro/entities/archivos-seguro.entity';
import { Cliente } from 'src/clientes/entities/cliente.entity';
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

  @Column('date', { nullable: true })
  fechaInicioContrato: Date;

  @Column('date', { nullable: true })
  fechaProximoPago: Date;

  @Column('text', { nullable: true, default: '' })
  firma: string;

  @Column('boolean',{default: false})
  option: boolean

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
}
