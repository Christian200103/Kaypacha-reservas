import { IsString, IsNumber, IsPositive, IsBoolean, IsOptional } from 'class-validator';

export class CreateRoomDto {

  @IsString()
  nombre: string;

  @IsString()
  descripcion: string;

  @IsNumber()
  @IsPositive()
  precioPorDia: number;

  @IsNumber()
  @IsPositive()
  capacidad: number;

  @IsNumber()
  @IsPositive()
  numeroCamas: number;

  @IsNumber()
  @IsPositive()
  numeroBanos: number;

  @IsOptional()
  @IsBoolean()
  activa?: boolean;
}
