import { Seguro } from 'src/seguro/entities/seguro.entity';
import { TipoSeguro } from 'src/tipo-seguro/entities/tipo-seguro.entity';
import {
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Beneficio {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  nombreBeneficio: string;

  @ManyToOne(() => TipoSeguro, (tipoSeguro) => tipoSeguro.coberturas)
  tipoSeguro: TipoSeguro;

  @ManyToMany(() => Seguro, (seguro) => seguro.beneficios)
  seguros: Seguro[];
}
