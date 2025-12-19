import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from './reservation.entity';
import { ReservationExtra } from './reservation-extra.entity';
import { ReservationsService } from './reservations.service';
import { ReservationsController } from './reservations.controller';
import { Room } from '../rooms/room.entity';
import { Extra } from '../extras/extra.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Reservation,
      ReservationExtra,
      Room,        // 👈 MUY IMPORTANTE
      Extra,       // 👈 MUY IMPORTANTE
    ]),
  ],
  providers: [ReservationsService],
  controllers: [ReservationsController],
  exports: [ReservationsService],
})
export class ReservationsModule {}
