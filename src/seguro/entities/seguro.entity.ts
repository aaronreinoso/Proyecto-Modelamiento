import { Beneficio } from 'src/beneficios/entities/beneficio.entity';
import { ClienteSeguro } from 'src/cliente-seguros/entities/cliente-seguro.entity';
import { Cobertura } from 'src/cobertura/entities/cobertura.entity';
import { TipoSeguro } from 'src/tipo-seguro/entities/tipo-seguro.entity';
import {
  Column,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Entity()
export class Seguro {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  nombre: string;

  @Column('text')
  tipoPago: string;

  @Column('float')
  valoraPagar: number;

  @Column('float', { nullable: true })
  valorCobertura?: number; // Para seguros de salud

  @Column('text', { nullable: true })
  duracion?: string; 

  @ManyToOne(() => TipoSeguro, (tipoSeguro) => tipoSeguro.seguros)
  tipoSeguro: TipoSeguro;

  @ManyToMany(() => Cobertura, (cobertura) => cobertura.seguros)
  @JoinTable()
  coberturas: Cobertura[];

  @ManyToMany(() => Beneficio, (beneficio) => beneficio.seguros)
  @JoinTable()
  beneficios: Beneficio[];

  // Relaciones con otras tablas
  @OneToMany(() => ClienteSeguro, (clienteSeguro) => clienteSeguro.seguro)
  clientesSeguro: ClienteSeguro[];
}
