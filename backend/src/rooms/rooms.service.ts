import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Room } from './room.entity';
import { ReservationsService } from '../reservations/reservations.service';

@Injectable()
export class RoomsService {
  constructor(
  @InjectRepository(Room)
  private readonly roomRepo: Repository<Room>,
  private readonly reservationsService: ReservationsService,
) {}

  // Crear habitación
  create(data: Partial<Room>) {
    const room = this.roomRepo.create(data);
    return this.roomRepo.save(room);
  }

  // Listar todas
  findAll() {
    return this.roomRepo.find({where: {activa:true}});
  }

  // Obtener una por ID
  async findOne(id: number) {
    const room = await this.roomRepo.findOne({ where: { id } });
    if (!room) throw new NotFoundException('Habitación no encontrada');
    return room;
  }

  // Actualizar
  async update(id: number, data: Partial<Room>) {
    const room = await this.findOne(id);
    Object.assign(room, data);
    return this.roomRepo.save(room);
  }

  // Eliminar lógico (recomendado)
  async remove(id: number) {
    const room = await this.findOne(id);
    room.activa = false;
    return this.roomRepo.save(room);
  }
  async findAvailableRooms(fechaInicio: string, fechaFin: string) {
  const rooms = await this.roomRepo.find({
    where: { activa: true },
  });

  const disponibles: Room[] = [];

  for (const room of rooms) {
    const disponible = await this.reservationsService.isRoomAvailable(
      room.id,
      fechaInicio,
      fechaFin,
    );

    if (disponible) {
      disponibles.push(room);
    }
  }

  return disponibles;
}

}

