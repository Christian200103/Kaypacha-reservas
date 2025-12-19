import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Reservation } from '../reservations/reservation.entity';
import { Comment } from '../comments/comment.entity';

@Entity()
export class User {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ name: 'rol', default: 'USER' })
  rol: 'USER' | 'ADMIN';

  @OneToMany(() => Reservation, reserva => reserva.user)
  reservas: Reservation[];

  @OneToMany(() => Comment, comentario => comentario.user)
  comentarios: Comment[];
}
