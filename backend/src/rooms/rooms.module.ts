import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Room } from './room.entity';
import { RoomsService } from './rooms.service';
import { RoomsController } from './rooms.controller';
import { ReservationsModule } from '../reservations/reservations.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Room]),
    ReservationsModule, // 👈 AQUÍ ESTÁ LA CLAVE
  ],
  controllers: [RoomsController],
  providers: [RoomsService],
})
export class RoomsModule {}
