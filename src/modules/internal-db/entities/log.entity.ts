import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity()
export class Log {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  type!: 'INFO' | 'ERROR';

  @Column('nvarchar', { length: 'max' })
  message!: string;

  @CreateDateColumn()
  createdAt!: Date;
}
