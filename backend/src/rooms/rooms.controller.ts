import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { Query } from '@nestjs/common';

@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomsService) {}

  @Post()
  create(@Body() body: CreateRoomDto) {
    return this.roomsService.create(body);
  }

  @Get()
  findAll() {
    return this.roomsService.findAll();
  }

  // 🔽 ESTA VA ANTES
  @Get('available')
  findAvailable(
    @Query('fechaInicio') fechaInicio: string,
    @Query('fechaFin') fechaFin: string,
  ) {
    return this.roomsService.findAvailableRooms(fechaInicio, fechaFin);
  }

  // 🔽 ESTA SIEMPRE AL FINAL
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.roomsService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: UpdateRoomDto) {
    return this.roomsService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.roomsService.remove(id);
  }
}

