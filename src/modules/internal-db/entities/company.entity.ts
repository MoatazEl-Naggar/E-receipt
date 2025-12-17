import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Company {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  taxId!: string;

  @Column()
  name!: string;

  @Column()
  activityCode!: string;
}
