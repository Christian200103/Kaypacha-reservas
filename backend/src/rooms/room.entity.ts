import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Reservation } from '../reservations/reservation.entity';
import { Comment } from '../comments/comment.entity';

@Entity()
export class Room {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column('text')
  descripcion: string;

  @Column('decimal', { precision: 10, scale: 2 })
  precioPorDia: number;

  @Column()
  capacidad: number;

  @Column()
  numeroCamas: number;

  @Column()
  numeroBanos: number;

  @Column({ default: true })
  activa: boolean;

  @OneToMany(() => Reservation, reserva => reserva.room)
  reservas: Reservation[];

  @OneToMany(() => Comment, comentario => comentario.room)
  comentarios: Comment[];
}
