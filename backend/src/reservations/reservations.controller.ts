import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Get,
  Patch,
  Param,
} from '@nestjs/common';

import { ReservationsService } from './reservations.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';

@Controller('reservations')
export class ReservationsController {
  constructor(
    private readonly reservationsService: ReservationsService,
  ) {}

  // ✅ RESERVAS DEL USUARIO LOGUEADO
  @UseGuards(JwtAuthGuard)
  @Get('my')
  findMyReservations(@Req() req) {
    return this.reservationsService.findByUser(req.user.id);
  }

  // ✅ CREAR RESERVA (USER)
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() dto: CreateReservationDto, @Req() req) {
    return this.reservationsService.create({
      ...dto,
      userId: req.user.id,
    });
  }

  // ✅ VER TODAS (ADMIN)
  @UseGuards(JwtAuthGuard, new RolesGuard('ADMIN'))
  @Get()
  findAll() {
    return this.reservationsService.findAll();
  }
  
  @UseGuards(JwtAuthGuard)
@Post(':id/pay')
pagarReserva(@Param('id') id: number, @Req() req) {
  return this.reservationsService.confirmarPago(id, req.user.id);
}
  @UseGuards(JwtAuthGuard, new RolesGuard('ADMIN'))
  @Patch(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.reservationsService.cancel(+id);
  }
  

}
