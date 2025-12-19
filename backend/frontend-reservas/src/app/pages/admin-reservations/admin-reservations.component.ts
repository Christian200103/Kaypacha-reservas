import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationsService } from '../../services/reservations.service';

@Component({
  selector: 'app-admin-reservations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-reservations.component.html',
})
export class AdminReservationsComponent implements OnInit {
  reservations: any[] = [];

  constructor(private reservationsService: ReservationsService) {}

  ngOnInit() {
    this.reservationsService.getAllReservations().subscribe({
      next: data => this.reservations = data,
      error: err => alert(err.error?.message || 'Error'),
    });
  }

  confirmar(id: number) {
    this.reservationsService.confirmarReserva(id).subscribe({
      next: () => {
        alert('Reserva confirmada');
        this.ngOnInit();
      },
      error: err => alert(err.error?.message || 'Error'),
    });
  }

  cancelar(id: number) {
    this.reservationsService.cancelarReserva(id).subscribe({
      next: () => {
        alert('Reserva cancelada');
        this.ngOnInit();
      },
      error: err => alert(err.error?.message || 'Error'),
    });
  }
}
