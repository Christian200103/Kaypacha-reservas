import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationsService, } from '../../services/reservations.service';


@Component({
  selector: 'app-my-reservations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-reservations.component.html',
})
export class MyReservationsComponent implements OnInit {
  reservations: any[] = [];

  constructor(private reservationsService: ReservationsService) {}

  ngOnInit(): void {
  this.reservationsService.getMyReservations().subscribe({
    next: (data: any) => {
      console.log('DATA CRUDA DEL BACKEND 👉', data);

      this.reservations = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
          ? data.data
          : [];

      console.log('RESERVATIONS LENGTH 👉', this.reservations.length);
    },
    error: (err: any) => {
      console.error('ERROR PETICIÓN 👉', err);
    },
  });
}
pagar(id: number) {
  this.reservationsService.pagarReserva(id).subscribe({
    next: () => {
      alert('Reserva confirmada');
      this.ngOnInit(); // recargar reservas
    },
    error: (err: any ) => {
      alert(err.error?.message || 'Error al pagar');
    }
  });
}



}