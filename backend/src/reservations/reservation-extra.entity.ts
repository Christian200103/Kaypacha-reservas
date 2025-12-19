import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Reservation } from './reservation.entity';
import { Extra } from '../extras/extra.entity';

@Entity()
export class ReservationExtra {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  cantidad: number;

  @Column('decimal', { precision: 10, scale: 2 })
  precioUnitario: number;

  @ManyToOne(() => Reservation, reserva => reserva.extras)
  reservation: Reservation;

  @ManyToOne(() => Extra, extra => extra.reservationExtras)
  extra: Extra;
}
