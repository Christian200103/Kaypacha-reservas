import { IsNumber, IsString } from 'class-validator';

export class CreatePaymentDto {
  @IsNumber()
  reservationId: number;

  @IsNumber()
  monto: number;

  @IsString()
  metodo: string;
}
