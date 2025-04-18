import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Beneficio {
    
        @PrimaryGeneratedColumn('uuid')
        id: string;
    
        @Column('text')
        nombreBeneficio: string;

}
