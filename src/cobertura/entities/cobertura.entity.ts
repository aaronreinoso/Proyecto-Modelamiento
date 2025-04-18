import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
@Entity()
export class Cobertura {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column('text')
    nombreCobertura: string;
}
