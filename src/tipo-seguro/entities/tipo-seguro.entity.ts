import { Beneficio } from 'src/beneficios/entities/beneficio.entity';
import { Cobertura } from 'src/cobertura/entities/cobertura.entity';
import { Seguro } from 'src/seguro/entities/seguro.entity';
import {
  Column,
  Entity,
  JoinColumn,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class TipoSeguro {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  nombreTipoSeguro: string;

  @OneToMany(() => Beneficio, (beneficio) => beneficio.tipoSeguro)
  @JoinColumn({ name: 'idBeneficio' })
  beneficios: Beneficio[];

  @OneToMany(() => Cobertura, (cobertura) => cobertura.tipoSeguro)
  @JoinColumn({ name: 'idCobertura' })
  coberturas: Cobertura[];

  @OneToMany(() => Seguro, (seguro) => seguro.tipoSeguro)
  @JoinColumn({ name: 'idSeguro' })
  seguros: Seguro[];
}
