import { IsNumber, IsString, IsDateString, IsOptional, IsArray } from 'class-validator';

export class CreateReservationDto {
  @IsNumber()
  roomId: number;

  @IsDateString()
  fechaInicio: string;

  @IsDateString()
  fechaFin: string;

  @IsNumber()
  cantidadPersonas: number;

  @IsOptional()
  @IsString()
  comentarioExtra?: string;

  @IsArray()
  extras: {
    extraId: number;
    cantidad: number;
  }[];
}
