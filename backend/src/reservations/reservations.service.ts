import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reservation } from './reservation.entity';
import { Room } from '../rooms/room.entity';
import { Extra } from '../extras/extra.entity';
import { ReservationExtra } from './reservation-extra.entity';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { NotFoundException } from '@nestjs/common';
@Injectable()
export class ReservationsService {
  constructor(
    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,

    @InjectRepository(Room)
    private readonly roomRepo: Repository<Room>,

    @InjectRepository(Extra)
    private readonly extraRepo: Repository<Extra>,

    @InjectRepository(ReservationExtra)
    private readonly reservationExtraRepo: Repository<ReservationExtra>,
  ) {}

  private calcularDias(inicio: string, fin: string): number {
    const i = new Date(inicio);
    const f = new Date(fin);
    const diff = f.getTime() - i.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

 async create(dto: {
  userId: number;
  roomId: number;
  fechaInicio: string;
  fechaFin: string;
  cantidadPersonas: number;
  comentarioExtra?: string;
  extras: { extraId: number; cantidad: number }[];
}) {

  const inicio = new Date(dto.fechaInicio);
  const fin = new Date(dto.fechaFin);

  if (fin <= inicio) {
    throw new BadRequestException('Fechas inválidas');
  }

  const room = await this.roomRepo.findOne({
    where: { id: dto.roomId },
  });

  if (!room) {
    throw new BadRequestException('Habitación no existe');
  }

  const cruces = await this.reservationRepo
    .createQueryBuilder('r')
    .innerJoin('r.room', 'room')
    .where('room.id = :roomId', { roomId: room.id })
    .andWhere('r.fechaInicio < :fechaFin', { fechaFin: dto.fechaFin })
    .andWhere('r.fechaFin > :fechaInicio', { fechaInicio: dto.fechaInicio })
    .getCount();

  if (cruces > 0) {
    throw new BadRequestException('Habitación no disponible en esas fechas');
  }

  const dias = this.calcularDias(dto.fechaInicio, dto.fechaFin);
  const subtotalHabitacion = dias * Number(room.precioPorDia);

  let subtotalExtras = 0;
  const extrasGuardados: ReservationExtra[] = [];

  for (const item of dto.extras) {
    const extra = await this.extraRepo.findOne({
      where: { id: item.extraId },
    });
    if (!extra) continue;

    subtotalExtras += Number(extra.precio) * item.cantidad;

    const re = this.reservationExtraRepo.create({
      extra,
      cantidad: item.cantidad,
      precioUnitario: extra.precio,
    });

    extrasGuardados.push(re);
  }

  const total = subtotalHabitacion + subtotalExtras;

  const reservation = this.reservationRepo.create({
    fechaInicio: dto.fechaInicio,
    fechaFin: dto.fechaFin,
    cantidadPersonas: dto.cantidadPersonas,
    comentarioExtra: dto.comentarioExtra,
    subtotalHabitacion,
    subtotalExtras,
    total,
    estado: 'PENDIENTE',
    room,
    user: { id: dto.userId } as any,
  });

  const saved = await this.reservationRepo.save(reservation);

  for (const re of extrasGuardados) {
    re.reservation = saved;
    await this.reservationExtraRepo.save(re);
  }

  return saved;
}


  async isRoomAvailable(
  roomId: number,
  fechaInicio: string,
  fechaFin: string,
): Promise<boolean> {

  if (fechaInicio >= fechaFin) {
    throw new BadRequestException('Fechas inválidas');
  }

  const count = await this.reservationRepo
    .createQueryBuilder('r')
    .innerJoin('r.room', 'room')
    .where('room.id = :roomId', { roomId })
    .andWhere('r.fechaInicio < :fechaFin', { fechaFin })
    .andWhere('r.fechaFin > :fechaInicio', { fechaInicio })
    .getCount();

  return count === 0;
}
// 👤 USER → VER MIS RESERVAS
async findByUser(userId: number) {
  return this.reservationRepo.find({
    where: { user: { id: userId } },
    relations: ['room', 'extras', 'user'],
    order: { createdAt: 'DESC' },
  });
}

findAll() {
  return this.reservationRepo.find({
    relations: {
      user: true,
      room: true,
      extras: true,
    },
    order: {
      createdAt: 'DESC',
    },
  });
}

// 👤 USER → PAGAR RESERVA
async confirmarPago(reservationId: number, userId: number) {
  const reservation = await this.reservationRepo.findOne({
    where: { id: reservationId },
    relations: ['user'],
  });

  if (!reservation) {
    throw new BadRequestException('Reserva no encontrada');
  }

  if (reservation.user.id !== userId) {
    throw new BadRequestException('No autorizado');
  }

  if (reservation.estado !== 'PENDIENTE') {
    throw new BadRequestException('Reserva ya procesada');
  }

  reservation.estado = 'PAGADO';
  return this.reservationRepo.save(reservation);
}

  // ======================================================
  // 👑 ADMIN → CANCELAR RESERVA
  // ======================================================
  async cancel(id: number) {
    const reservation = await this.reservationRepo.findOne({
      where: { id },
    });

    if (!reservation) {
      throw new NotFoundException('Reserva no encontrada');
    }

    if (reservation.estado === 'CANCELADA') {
      return reservation;
    }

    reservation.estado = 'CANCELADA';
    return this.reservationRepo.save(reservation);
  }

}

