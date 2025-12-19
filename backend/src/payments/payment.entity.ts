import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Reservation } from '../reservations/reservation.entity';

@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;        // 👈 DEBE EXISTIR

  @Column()
  metodo: string;       // 👈 DEBE EXISTIR

  @Column({ default: 'CONFIRMADO' })
  estado: 'CONFIRMADO' | 'PENDIENTE';

  @ManyToOne(() => Reservation, reservation => reservation.payments)
  reservation: Reservation;
}
