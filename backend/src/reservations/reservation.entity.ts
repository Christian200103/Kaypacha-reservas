import {
  Entity, PrimaryGeneratedColumn, Column,
  ManyToOne, OneToMany, CreateDateColumn
} from 'typeorm';
import { User } from '../users/user.entity';
import { Room } from '../rooms/room.entity';
import { ReservationExtra } from './reservation-extra.entity';
import { Payment } from '../payments/payment.entity';

@Entity()
export class Reservation {

  @PrimaryGeneratedColumn()
  id: number;

  @Column('date')
  fechaInicio: string;

  @Column('date')
  fechaFin: string;

  @Column()
  cantidadPersonas: number;

  @Column('decimal', { precision: 10, scale: 2 })
  subtotalHabitacion: number;

  @Column('decimal', { precision: 10, scale: 2 })
  subtotalExtras: number;

  @Column('decimal', { precision: 10, scale: 2 })
  total: number;

  @Column({ nullable: true })
  comentarioExtra: string;

 @Column()
  estado: 'PENDIENTE' | 'PAGADO' | 'CANCELADA';

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, user => user.reservas)
  user: User;

  @ManyToOne(() => Room, room => room.reservas)
  room: Room;

  @OneToMany(() => ReservationExtra, re => re.reservation)
  extras: ReservationExtra[];

  @OneToMany(() => Payment, pago => pago.reservation)
  pagos: Payment[];
  @OneToMany(() => Payment, payment => payment.reservation)
  payments: Payment[];

}
