import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ReservationExtra } from '../reservations/reservation-extra.entity';

@Entity()
export class Extra {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precio: number;

  @Column({ default: true })
  activo: boolean;

  @OneToMany(() => ReservationExtra, re => re.extra)
  reservationExtras: ReservationExtra[];
}
