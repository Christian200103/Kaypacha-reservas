import { Controller, Get } from '@nestjs/common';

@Controller('reservas')
export class ReservasController {

  @Get()
  listar() {
    return 'Listado de reservas';
  }
}
