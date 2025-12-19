import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { Reservation } from '../reservations/reservation.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentRepo: Repository<Payment>,

    @InjectRepository(Reservation)
    private readonly reservationRepo: Repository<Reservation>,
  ) {}

  async create(dto: any) {
    const reservation = await this.reservationRepo.findOne({
      where: { id: dto.reservationId },
    });

    if (!reservation) {
      throw new BadRequestException('Reserva no existe');
    }

    const payment = this.paymentRepo.create({
      monto: dto.monto,
      metodo: dto.metodo,
      reservation,
    });

    reservation.estado = 'PAGADO';
    await this.reservationRepo.save(reservation);

    return this.paymentRepo.save(payment);
  }

  findAll() {
    return this.paymentRepo.find({
      relations: ['reservation'],
    });
  }
}
